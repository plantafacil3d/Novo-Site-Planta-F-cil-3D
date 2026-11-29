import 'server-only'

import { criarClienteServidor } from '@/lib/supabase/server'
import { criarClientePublico } from '@/lib/supabase/publico'
import { AppError } from '@/types/erro'
import type { AcessoDoArquivo, DestinoDeArquivo, EnvioAutorizado } from '@/types/envio'

import { bucketDoAcesso } from './buckets'
import type { ArquivoNoStorage, ArquivoPublico, FileStorage } from './FileStorage'

/** Quanto tempo (segundos) a cópia de um arquivo público fica guardada no servidor: 1 ano. */
const CACHE_DA_COPIA_SEGUNDOS = 31_536_000
/** Acima disso o arquivo público não é entregue (as fotos reduzidas ficam bem abaixo). */
const TAMANHO_MAXIMO_PUBLICO = 8 * 1024 * 1024

/** Quantos bytes do começo do arquivo o servidor lê para conferir o formato. */
const BYTES_DE_INICIO = 16
/** Segundos de validade do link temporário usado só para ler o começo do arquivo. */
const VALIDADE_DA_LEITURA = 60
/** Quantos caminhos vão por requisição ao apagar arquivos. */
const CAMINHOS_POR_LOTE = 100

type ErroDoStorage = { message: string; status?: number; statusCode?: string }

const naoEncontrado = (erro: ErroDoStorage) =>
  erro.status === 404 || erro.statusCode === '404' || /not found/i.test(erro.message)

function traduzir(erro: ErroDoStorage): AppError {
  if (erro.status === 403 || erro.statusCode === '403') {
    return new AppError('sem_permissao', 'Você não tem permissão para isso.')
  }
  return new AppError('falha_inesperada', 'Não foi possível concluir a operação com os arquivos.')
}

async function armazem(acesso: AcessoDoArquivo) {
  const supabase = await criarClienteServidor()
  return supabase.storage.from(bucketDoAcesso[acesso])
}

/** Prazo para conferir o arquivo: passou disso, vira erro em vez de deixar a tela esperando. */
const PRAZO_DA_LEITURA_MS = 15_000
/** Se o Storage ignorar o pedido de "só o começo" e mandar o arquivo todo, acima disso a leitura para. */
const TAMANHO_MAXIMO_SEM_RANGE = 64 * 1024

/**
 * Lê só o começo do arquivo (pedido `Range`; o Storage responde 206 com poucos bytes). Não lê pelo
 * fluxo da resposta: cancelar o fluxo antes do fim pode ficar esperando para sempre no servidor.
 */
async function lerInicio(url: string): Promise<Uint8Array> {
  const resposta = await fetch(url, {
    headers: { Range: `bytes=0-${BYTES_DE_INICIO - 1}` },
    cache: 'no-store',
    signal: AbortSignal.timeout(PRAZO_DA_LEITURA_MS),
  })
  if (!resposta.ok) {
    throw new AppError('falha_inesperada', 'Não foi possível conferir o arquivo enviado.')
  }

  const tamanho = Number(resposta.headers.get('content-length') ?? 0)
  if (resposta.status !== 206 && tamanho > TAMANHO_MAXIMO_SEM_RANGE) {
    resposta.body?.cancel().catch(() => undefined)
    throw new AppError('falha_inesperada', 'Não foi possível conferir o arquivo enviado.')
  }

  const bytes = new Uint8Array(await resposta.arrayBuffer())
  return bytes.slice(0, BYTES_DE_INICIO)
}

export class SupabaseFileStorage implements FileStorage {
  async autorizarEnvio({
    acesso,
    caminho,
    tipoDoConteudo,
  }: DestinoDeArquivo & { tipoDoConteudo: string }): Promise<EnvioAutorizado> {
    const { data, error } = await (await armazem(acesso)).createSignedUploadUrl(caminho)
    if (error) throw traduzir(error)
    return { acesso, caminho, token: data.token, tipoDoConteudo }
  }

  async inspecionar({ acesso, caminho }: DestinoDeArquivo): Promise<ArquivoNoStorage | null> {
    const bucket = await armazem(acesso)

    const { data: info, error } = await bucket.info(caminho)
    if (error) {
      if (naoEncontrado(error)) return null
      throw traduzir(error)
    }

    const { data: leitura, error: erroDeLeitura } = await bucket.createSignedUrl(
      caminho,
      VALIDADE_DA_LEITURA,
    )
    if (erroDeLeitura) throw traduzir(erroDeLeitura)

    return { tamanho: info.size ?? 0, inicio: await lerInicio(leitura.signedUrl) }
  }

  async urlPublica({ acesso, caminho }: DestinoDeArquivo): Promise<string> {
    // `getPublicUrl` não precisa de sessão (só serve para o bucket "publico"); usa o client sem
    // cookies porque este método também roda em build time (`generateStaticParams`).
    const supabase = criarClientePublico()
    return supabase.storage.from(bucketDoAcesso[acesso]).getPublicUrl(caminho).data.publicUrl
  }

  async lerPublico({ acesso, caminho }: DestinoDeArquivo): Promise<ArquivoPublico | null> {
    if (acesso === 'privado') return null
    const url = await this.urlPublica({ acesso, caminho })
    // Pedidos simultâneos da mesma foto (vários tamanhos da mesma página chegam juntos) esperam o mesmo
    // download: sem isso, cada um achava a cópia ainda vazia e baixava a foto de novo do Storage.
    // Cada um recebe a sua cópia dos bytes, para nenhuma resposta mexer na de outra.
    let leitura = leiturasEmAndamento.get(url)
    if (!leitura) {
      leitura = baixarPublico(url).finally(() => leiturasEmAndamento.delete(url))
      leiturasEmAndamento.set(url, leitura)
    }
    const arquivo = await leitura
    return arquivo && { ...arquivo, conteudo: arquivo.conteudo.slice(0) }
  }

  async copiar({ acesso, caminho }: DestinoDeArquivo, caminhoNovo: string): Promise<void> {
    // A cópia roda dentro do próprio Storage: o arquivo não passa pelo servidor do site.
    const { error } = await (await armazem(acesso)).copy(caminho, caminhoNovo)
    if (error) throw traduzir(error)
  }

  async remover(destinos: DestinoDeArquivo[]): Promise<void> {
    for (const acesso of Object.keys(bucketDoAcesso) as AcessoDoArquivo[]) {
      const caminhos = destinos.filter((item) => item.acesso === acesso).map((item) => item.caminho)
      if (caminhos.length === 0) continue
      const armazemDoAcesso = await armazem(acesso)
      // Em lotes: excluir vários projetos de uma vez pode somar milhares de caminhos, e uma
      // requisição só desse tamanho é recusada.
      for (let inicio = 0; inicio < caminhos.length; inicio += CAMINHOS_POR_LOTE) {
        const lote = caminhos.slice(inicio, inicio + CAMINHOS_POR_LOTE)
        const { error } = await armazemDoAcesso.remove(lote)
        if (error) throw traduzir(error)
      }
    }
  }
}

/** Downloads de arquivo público em andamento, por endereço (some da lista quando termina). */
const leiturasEmAndamento = new Map<string, Promise<ArquivoPublico | null>>()

async function baixarPublico(url: string): Promise<ArquivoPublico | null> {
  // `force-cache` guarda a resposta no servidor (só as de status 200): cada foto sai do Storage uma
  // vez e os pedidos seguintes, de qualquer visitante, vêm da cópia. Os arquivos têm nome único, então
  // um prazo de 1 ano não serve foto velha no lugar da nova.
  const resposta = await fetch(url, {
    cache: 'force-cache',
    next: { revalidate: CACHE_DA_COPIA_SEGUNDOS },
    signal: AbortSignal.timeout(PRAZO_DA_LEITURA_MS),
  })
  if (!resposta.ok) return null
  const conteudo = await resposta.arrayBuffer()
  if (conteudo.byteLength > TAMANHO_MAXIMO_PUBLICO) return null
  return { conteudo, tipo: resposta.headers.get('content-type') ?? 'application/octet-stream' }
}
