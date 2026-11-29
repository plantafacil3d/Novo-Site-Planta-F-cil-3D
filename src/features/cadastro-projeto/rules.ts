import type { ProjetoAdmin } from '@/features/admin'
import { extensaoDe, formatarTamanho } from '@/services/upload/arquivos'
import type { AcessoDoArquivo, DestinoDeArquivo } from '@/types/envio'

import { categoriasDoCadastro, etapasDoCadastro } from './catalogo'
import type {
  ArquivoACopiar,
  ArquivoCompletoDoBanco,
  ArquivoDoPayload,
  ArquivoEscolhido,
  CadastroCompletoDoBanco,
  CadastroGravavel,
  ComplementarGravavel,
  LegendaDaObra,
  ObraGravavel,
  ComplementarProjeto,
  DadosDoNomeDaImagem,
  DadosProjeto,
  DadosValidaveis,
  EstadoParaPublicar,
  EtapaId,
  ErrosDaEtapa,
  ImagemProjeto,
  ItemDaPlanta,
  MetaArquivo,
  PapelDoArquivo,
  PavimentoGravavel,
  PavimentoProjeto,
  PayloadProjeto,
  PlanoDeCopia,
  ProjetoVinculado,
  SimNao,
  SituacaoDaEtapa,
} from './types'

const MB = 1024 * 1024

/** Limites do formulário. Cada um existe só aqui; telas e schemas leem daqui. */
export const LIMITES = {
  tituloMax: 120,
  codigoYoutubeMax: 30,
  resumoMin: 80,
  resumoMax: 500,
  descricaoMax: 4000,
  ambientesMax: 150,
  indicadoParaMax: 150,
  aplicacoesMax: 150,
  tagsMax: 10,
  tagTamanhoMax: 30,
  linkMax: 500,
  itemMax: 100,
  itensMax: 100,
  /** Tamanho do texto que cabe nos campos de lista (itens, tags), para colar vários separados por vírgula. */
  listaColadaMax: 5000,
  pavimentoNomeMax: 60,
  pavimentosMax: 30,
  itemDaPlantaNomeMax: 80,
  itensDaPlantaMax: 60,
  /** Metragem de um item da planta, em m². */
  metragemMax: 9999,
  numeroBolinhaMax: 999,
  complementarTituloMax: 80,
  complementarDescricaoMin: 10,
  complementarDescricaoMax: 300,
  /** Aba Marketing: comentários com estrelas (a página mostra 3 por linha). */
  comentariosMax: 30,
  comentarioTextoMax: 300,
  comentarioNomeMax: 40,
  comentarioCidadeMax: 40,
  /** Aba Marketing, "Obras de clientes": o mosaico da página mostra 5 fotos (1 grande + 4). */
  obrasMax: 5,
  obraCidadeMax: 40,
  /** Aba "Variações": projetos ligados à mão (os de mesmo código não contam aqui). */
  variacoesMax: 20,
  /** Quantos projetos a busca da aba de variações mostra por vez. */
  buscaDeVariacoesMax: 8,
  /** Texto da busca da aba de variações: mínimo para buscar e teto (skill `seguranca` §8.1). */
  buscaDeVariacoesMin: 2,
  buscaDeVariacoesTextoMax: 100,
  /** Tamanho máximo da imagem JÁ gravada no Storage (depois de reduzida). */
  imagemMaxBytes: 2 * MB,
  /** Tamanho máximo da imagem que o usuário escolhe no computador, antes de ser reduzida. */
  imagemOriginalMaxBytes: 20 * MB,
  /** Vale para cada PDF de complementar e para a soma dos arquivos de entrega do projeto. */
  anexoMaxBytes: 20 * MB,
  /** Quantos arquivos entram numa chamada de `prepararEnvioEmLote`/`confirmarEnvioEmLote`. */
  loteDeArquivosMax: 12,
} as const

/** Tipos aceitos por extensão. Navegadores nem sempre informam o MIME de ZIP e RAR: vazio também passa. */
const TIPOS_POR_EXTENSAO: Record<string, readonly string[]> = {
  jpg: ['image/jpeg'],
  jpeg: ['image/jpeg'],
  png: ['image/png'],
  webp: ['image/webp'],
  pdf: ['application/pdf'],
  zip: ['application/zip', 'application/x-zip-compressed', 'application/x-zip'],
  rar: ['application/vnd.rar', 'application/x-rar-compressed', 'application/x-rar'],
}

export const ARQUIVOS_DE_IMAGEM = {
  extensoes: ['jpg', 'jpeg', 'png', 'webp'],
  accept: '.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp',
} as const

/**
 * Como as imagens públicas são reduzidas ANTES de ir ao Storage: limite em px (do lado maior, salvo
 * indicação) e qualidade do WebP (0 a 1). Fotos e plantas separadas: planta tem linhas finas e texto, e
 * ainda recebe zoom na tela cheia; as prévias do projeto (plantas e detalhamentos) usam o perfil
 * `planta`. Os prints de clientes (aba Marketing) são conversas de celular, altas e estreitas, e a
 * qualidade importa pouco: limite de 800 px na LARGURA (1080×2340 vira ~800×1733, ~100–200 KB). Limitar
 * o lado maior a 800 daria 369 px de largura, menos que os ~530 px que o cartão de 264 px pede em tela
 * nítida: a letra borraria. Nunca amplia: imagem menor que o limite mantém as dimensões, mas JPG e PNG
 * sempre viram WebP (só um WebP que já cabe no limite segue como está).
 * Os mesmos números estão em `scripts/reduzir-fotos-storage.mjs` (as fotos antigas): mudou aqui, mude lá.
 */
export const REDUCAO_DE_IMAGEM = {
  foto: { limite: 1920, qualidade: 0.85 },
  planta: { limite: 2400, qualidade: 0.9 },
  print: { limite: 800, medida: 'largura', qualidade: 0.8 },
} as const

export const ARQUIVOS_DE_PDF = { extensoes: ['pdf'], accept: '.pdf,application/pdf' } as const

export const ARQUIVOS_DE_ENTREGA = {
  extensoes: ['pdf', 'zip', 'rar'],
  accept: '.pdf,.zip,.rar,application/pdf,application/zip,application/vnd.rar',
} as const

type MetadadosDeArquivo = MetaArquivo

// ── Texto ────────────────────────────────────────────────────────────────────────────────────────

/** Os símbolos `<` e `>` não são aceitos em nenhum campo de texto. */
export const semSimbolos = (texto: string) => texto.replace(/[<>]/g, '')

export const temSimbolosProibidos = (texto: string) => /[<>]/.test(texto)

/** "Sobrado Pequeno & Moderno!" → "sobrado-pequeno-moderno" (sem acento, só letras, números e hífen). */
export function gerarSlug(titulo: string): string {
  return titulo
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100)
    .replace(/-+$/g, '')
}

/** Slug que o título pede (`projeto` se o título não tiver letra nem número). */
export const slugDoTitulo = (titulo: string) => gerarSlug(titulo) || 'projeto'

/** 1ª tentativa = o slug puro; depois `-2`, `-3`... (título repetido é normal). */
export const tentativaDeSlug = (base: string, tentativa: number) =>
  tentativa === 1 ? base : `${base.slice(0, 96)}-${tentativa}`

/** O slug gravado já corresponde ao título (puro ou com `-2`, `-3`... por causa de repetidos)? */
export const slugCorrespondeAoTitulo = (slug: string, base: string) =>
  slug === base || new RegExp(`^${base.slice(0, 96)}-\\d+$`).test(slug)

/**
 * Acrescenta um texto a uma lista (tags, itens incluídos): sem espaços nas pontas, sem `<` e `>`,
 * sem repetir (maiúsculas e minúsculas contam igual) e até o limite. Texto vazio é ignorado.
 * Devolve a lista nova e, se não deu para acrescentar, o motivo.
 */
export function adicionarTexto(
  lista: readonly string[],
  texto: string,
  mensagens: { limite?: number; repetido: string; cheio: string },
): { lista: string[]; erro: string | null } {
  const limpo = semSimbolos(texto).trim()
  if (limpo === '') return { lista: [...lista], erro: null }
  if (lista.some((item) => item.toLowerCase() === limpo.toLowerCase())) {
    return { lista: [...lista], erro: mensagens.repetido }
  }
  if (mensagens.limite !== undefined && lista.length >= mensagens.limite) {
    return { lista: [...lista], erro: mensagens.cheio }
  }
  return { lista: [...lista, limpo], erro: null }
}

/**
 * Acrescenta vários textos de uma vez, vindos de um texto separado por vírgula ou quebra de linha
 * ("piscina, churrasqueira, 3 suítes"). Cada parte passa pelas mesmas regras de `adicionarTexto`;
 * as que não entram (repetidas, acima de `tamanhoMax` ou além do limite da lista) são só contadas.
 */
export function adicionarVarios(
  lista: readonly string[],
  texto: string,
  opcoes: { limite?: number; tamanhoMax: number },
): { lista: string[]; ignorados: number } {
  const partes = texto.split(/[,\n]/).filter((parte) => parte.trim() !== '')
  let atual = [...lista]
  let ignorados = 0
  for (const parte of partes) {
    const limpo = semSimbolos(parte).trim()
    const resultado = adicionarTexto(atual, limpo, {
      limite: opcoes.limite,
      repetido: '',
      cheio: '',
    })
    if (resultado.erro || limpo.length > opcoes.tamanhoMax) ignorados += 1
    else atual = resultado.lista
  }
  return { lista: atual, ignorados }
}

/** Só dígitos (campos inteiros). */
export const filtrarInteiro = (texto: string) => texto.replace(/\D/g, '').slice(0, 5)

/** Dígitos e uma vírgula (medidas em metros); o ponto vira vírgula. */
export function filtrarDecimal(texto: string): string {
  const limpo = texto.replace(/\./g, ',').replace(/[^\d,]/g, '')
  const [inteiro = '', ...resto] = limpo.split(',')
  return (resto.length > 0 ? `${inteiro},${resto.join('')}` : inteiro).slice(0, 8)
}

/** Dígitos, ponto e vírgula (preço em reais, como "1.299,90"). */
export const filtrarPreco = (texto: string) => texto.replace(/[^\d.,]/g, '').slice(0, 12)

/** Letras, números e hífen, sempre maiúsculo (código manual do projeto, ligado ao vídeo do YouTube). */
export const filtrarCodigoManual = (texto: string) =>
  texto
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, '')
    .slice(0, LIMITES.codigoYoutubeMax)

// ── Números ──────────────────────────────────────────────────────────────────────────────────────

/**
 * Lê o preço digitado em reais ("399,90", "1.299,90") e devolve centavos inteiros.
 * Vazio ou texto que não é preço devolve `null`.
 */
export function lerPrecoEmCentavos(texto: string): number | null {
  const limpo = texto.replace(/R\$|\s/g, '')
  if (limpo === '') return null
  const normal = limpo.includes(',') ? limpo.replace(/\./g, '').replace(',', '.') : limpo
  if (!/^\d{1,7}(\.\d{1,2})?$/.test(normal)) return null
  return Math.round(Number(normal) * 100)
}

/** Lê um número digitado (aceita vírgula). Vazio ou inválido devolve `null`. */
export function lerNumero(texto: string): number | null {
  const limpo = texto.trim().replace(',', '.')
  if (limpo === '') return null
  const numero = Number(limpo)
  return Number.isFinite(numero) ? numero : null
}

// ── Arquivos ─────────────────────────────────────────────────────────────────────────────────────

// `formatarTamanho`/`extensaoDe` moram em `services/upload/arquivos`: também servem a biblioteca de
// arquivos de exemplo (reexportadas abaixo para quem já importava daqui).
export { extensaoDe, formatarTamanho }

function tipoCombinaComExtensao(extensao: string, tipo: string): boolean {
  const aceitos = TIPOS_POR_EXTENSAO[extensao]
  if (!aceitos) return false
  const minusculo = tipo.toLowerCase()
  return minusculo === '' || minusculo === 'application/octet-stream' || aceitos.includes(minusculo)
}

function erroDoFormatoDaImagem({ nomeArquivo, tipo }: MetadadosDeArquivo): string | null {
  const extensao = extensaoDe(nomeArquivo)
  const permitida = (ARQUIVOS_DE_IMAGEM.extensoes as readonly string[]).includes(extensao)
  // Imagem exige o MIME certo: tipo vazio ou genérico não passa (diferente de ZIP e RAR).
  const tipoConfere = TIPOS_POR_EXTENSAO[extensao]?.includes(tipo.toLowerCase()) ?? false
  return !permitida || !tipoConfere ? 'Use uma imagem JPG, PNG ou WEBP.' : null
}

/**
 * Motivo de a imagem GRAVADA no Storage não servir (JPG, PNG ou WEBP, até 2 MB), ou `null` se estiver
 * certa. O servidor usa esta; as imagens novas já chegam reduzidas.
 */
export function erroDeImagem(arquivo: MetadadosDeArquivo): string | null {
  const formato = erroDoFormatoDaImagem(arquivo)
  if (formato) return formato
  if (arquivo.tamanho <= 0) return 'O arquivo está vazio.'
  if (arquivo.tamanho > LIMITES.imagemMaxBytes) return 'A imagem passa de 2 MB.'
  return null
}

/**
 * Motivo de a imagem ESCOLHIDA no computador não servir, antes de ser reduzida: mesmo formato, mas o
 * limite de tamanho é o do arquivo original (até 20 MB), não o do arquivo já reduzido.
 */
export function erroDeImagemEscolhida(arquivo: MetadadosDeArquivo): string | null {
  const formato = erroDoFormatoDaImagem(arquivo)
  if (formato) return formato
  if (arquivo.tamanho <= 0) return 'O arquivo está vazio.'
  if (arquivo.tamanho > LIMITES.imagemOriginalMaxBytes) return 'A imagem passa de 20 MB.'
  return null
}

/** Motivo de o arquivo não servir para a entrega, dado o conjunto de extensões aceitas. */
export function erroDeAnexo(
  { nomeArquivo, tamanho, tipo }: MetadadosDeArquivo,
  aceitas: readonly string[],
): string | null {
  const extensao = extensaoDe(nomeArquivo)
  if (!aceitas.includes(extensao) || !tipoCombinaComExtensao(extensao, tipo)) {
    return aceitas.length === 1 ? 'Use um arquivo PDF.' : 'Use um arquivo PDF, ZIP ou RAR.'
  }
  if (tamanho <= 0) return 'O arquivo está vazio.'
  if (tamanho > LIMITES.anexoMaxBytes) return 'O arquivo passa de 20 MB.'
  return null
}

export const somarTamanhos = (arquivos: readonly { tamanho: number }[]) =>
  arquivos.reduce((total, arquivo) => total + arquivo.tamanho, 0)

// ── Links ────────────────────────────────────────────────────────────────────────────────────────

const HOSPEDAGENS_DE_VIDEO = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtu.be',
  'vimeo.com',
  'www.vimeo.com',
  'player.vimeo.com',
])

function lerHttps(texto: string): URL | null {
  try {
    const url = new URL(texto)
    return url.protocol === 'https:' ? url : null
  } catch {
    return null
  }
}

/** Link seguro (só `https:`); bloqueia `javascript:` e afins. */
export const ehLinkHttps = (texto: string) => lerHttps(texto) !== null

/** Link de vídeo ou tour virtual: só YouTube ou Vimeo, por `https:`. */
export function ehLinkDeVideo(texto: string): boolean {
  const url = lerHttps(texto)
  return url !== null && HOSPEDAGENS_DE_VIDEO.has(url.hostname.toLowerCase())
}

// ── Formulário ───────────────────────────────────────────────────────────────────────────────────

/** O que a aba "Variações" mostra de um projeto (ligado ou achado na busca). */
export function paraProjetoVinculado(
  projeto: Pick<ProjetoAdmin, 'id' | 'codigo' | 'titulo' | 'status'>,
): ProjetoVinculado {
  return {
    id: projeto.id,
    codigo: projeto.codigo,
    titulo: projeto.titulo,
    publicado: projeto.status === 'publicado',
  }
}

/** O formulário nasce vazio: nenhum campo vem com dado de exemplo. */
export function dadosVazios(): DadosProjeto {
  return {
    titulo: '',
    codigoYoutube: '',
    precoNormal: '',
    precoPromocional: '',
    categoria: '',
    estilo: '',
    resumo: '',
    descricao: '',
    ambientes: '',
    indicadoPara: '',
    aplicacoes: '',
    perfilTerreno: '',
    familiaCapacidade: '',
    tags: [],
    videoUrl: '',
    checkoutUrl: '',
    imagemPrincipal: null,
    imagens: [],
    plantaHumanizada: [],
    larguraTerreno: '',
    profundidadeTerreno: '',
    areaConstruida: '',
    quartos: '',
    suites: '',
    suiteMaster: '',
    banheiros: '',
    lavabo: '',
    vagas: '',
    pavimentos: '',
    piscina: '',
    areaGourmet: '',
    itens: [],
    arquivosExemplo: [],
    imagensPrevia: [],
    imagensDepoimento: [],
    comentariosClientes: [],
    imagensObra: [],
    legendasObra: {},
    provaSocialClientes: '',
    provaSocialNota: '',
    complementares: [],
    variacoesManuais: [],
    produtosLigados: [],
    entregaArquivos: [],
    entregaLink: '',
  }
}

/** A aba tem algo preenchido? Só interessa às opcionais, que sem conteúdo não mostram check. */
function temConteudo(etapa: EtapaId, dados: DadosProjeto): boolean {
  if (etapa === 'exemplos') return dados.arquivosExemplo.length > 0
  if (etapa === 'previas') return dados.imagensPrevia.length > 0
  if (etapa === 'marketing') {
    return (
      dados.imagensDepoimento.length > 0 ||
      dados.comentariosClientes.length > 0 ||
      dados.imagensObra.length > 0 ||
      dados.provaSocialClientes.trim() !== ''
    )
  }
  if (etapa === 'complementares') return dados.complementares.length > 0
  // Só conta o que foi escolhido à mão: ter código não garante que exista outro projeto com ele,
  // e o check acenderia antes de haver qualquer variação.
  if (etapa === 'variacoes') return dados.variacoesManuais.length > 0
  if (etapa === 'decoracao') return dados.produtosLigados.length > 0
  if (etapa === 'plantaHumanizada') return dados.plantaHumanizada.length > 0
  return true
}

/** Marcador da aba no menu, a partir dos erros dela. */
export function situacaoDaEtapa(
  etapa: EtapaId,
  erros: ErrosDaEtapa,
  dados: DadosProjeto,
): SituacaoDaEtapa {
  if (Object.keys(erros).length > 0) return 'pending'
  const opcional = etapasDoCadastro.find((item) => item.id === etapa)?.opcional
  return opcional && !temConteudo(etapa, dados) ? 'optional' : 'complete'
}

/** "Informações Gerais e Imagens" / "A, B e C". */
export function listarEmTexto(nomes: readonly string[]): string {
  if (nomes.length <= 1) return nomes.join('')
  return `${nomes.slice(0, -1).join(', ')} e ${nomes[nomes.length - 1]}`
}

/** Id do elemento HTML de um campo, a partir da chave do erro (`titulo` → `campo-titulo`). */
export const idDoCampo = (chave: string) => `campo-${chave.replaceAll('.', '-')}`

// ── Arquivos por papel ───────────────────────────────────────────────────────────────────────────

export const ehImagem = (papel: PapelDoArquivo) =>
  papel === 'principal' || papel === 'galeria' || ehImagemComNumero(papel)

/** Imagens, plantas, prévias e prints de clientes aparecem no site (público). Entrega e PDFs dos complementares são conteúdo pago (privado). */
export const acessoDoPapel = (papel: PapelDoArquivo): AcessoDoArquivo =>
  ehImagem(papel) ? 'publico' : 'privado'

const TIPO_DE_CONTEUDO: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  pdf: 'application/pdf',
  zip: 'application/zip',
  rar: 'application/vnd.rar',
}

/** Tipo que o Storage recebe, escolhido pela extensão (o do navegador nem sempre vem certo). */
export const tipoDeConteudoDaExtensao = (extensao: string): string | undefined =>
  TIPO_DE_CONTEUDO[extensao]

/** Motivo de o arquivo não servir para o papel dele, ou `null` se estiver certo. */
export function erroDoArquivoDoPapel(papel: PapelDoArquivo, arquivo: MetaArquivo): string | null {
  if (ehImagem(papel)) return erroDeImagem(arquivo)
  const aceitas = papel === 'entrega' ? ARQUIVOS_DE_ENTREGA.extensoes : ARQUIVOS_DE_PDF.extensoes
  return erroDeAnexo(arquivo, aceitas)
}

/** Caminho controlado pelo app: nunca vem do nome que o navegador enviou. */
export const caminhoDoArquivo = (
  projetoId: string,
  papel: PapelDoArquivo,
  id: string,
  extensao: string,
) => `${projetoId}/${papel}/${id}.${extensao}`

// ── Nome e texto alternativo das imagens (SEO) ───────────────────────────────────────────────────
//
// O nome vem só do cadastro (categoria, terreno, quartos): nunca do título, do código, do ID nem do
// nome que o navegador enviou. Dado que falta é omitido.

/** Só galeria, plantas, prévias, prints e fotos de obras de clientes são numerados no nome. */
export function ehImagemComNumero(papel: PapelDoArquivo) {
  return (
    papel === 'galeria' ||
    papel === 'planta' ||
    papel === 'previa' ||
    papel === 'depoimento' ||
    papel === 'obra'
  )
}

/** Quartos + suítes + suíte master: suíte também é quarto. */
export const somaDeQuartos = (dados: DadosDoNomeDaImagem): number =>
  (dados.quartos ?? 0) + (dados.suites ?? 0) + (dados.suiteMaster ?? 0)

const categoriaDoNome = (categoria: string | null) =>
  categoriasDoCadastro.find((item) => item.valor === categoria)

/** `10` → "10"; `10.5` → "10-5" (a vírgula não vai para o nome do arquivo). */
const medidaNoNome = (metros: number) => String(metros).replace('.', '-')

/** "10x20" / "10-5x20", ou `null` se faltar uma das medidas. */
function terrenoNoNome(dados: DadosDoNomeDaImagem): string | null {
  const { larguraM, profundidadeM } = dados
  if (!larguraM || !profundidadeM) return null
  return `${medidaNoNome(larguraM)}x${medidaNoNome(profundidadeM)}`
}

/** "3 quartos" / "1 quarto"; `null` se a soma for zero. */
function quartosPorExtenso(dados: DadosDoNomeDaImagem): string | null {
  const soma = somaDeQuartos(dados)
  if (soma <= 0) return null
  return soma === 1 ? '1 quarto' : `${soma} quartos`
}

/** "sobrado-10x20-3-quartos": a parte comum ao nome de todas as imagens do projeto. */
export function nomeBaseDaImagem(dados: DadosDoNomeDaImagem): string {
  const partes = [
    categoriaDoNome(dados.categoria)?.arquivo,
    terrenoNoNome(dados),
    quartosPorExtenso(dados)?.replace(' ', '-'),
  ].filter((parte): parte is string => Boolean(parte))
  return partes.join('-') || 'projeto'
}

const doisDigitos = (numero: number) => String(numero).padStart(2, '0')

/**
 * Código curto e único do arquivo, para o nome da imagem nunca se repetir: os 6 primeiros hex do id
 * (um UUID v4 sorteado no navegador). Sair do id, e não de um sorteio novo, faz o preparo e a
 * confirmação do envio chegarem ao mesmo nome, inclusive quando o envio é repetido.
 */
export const sufixoDaImagem = (id: string) => id.replaceAll('-', '').slice(0, 6).toLowerCase()

/** O sufixo no fim do nome: `-` e 6 hex minúsculos. */
const SUFIXO_NO_FIM = '(?:-[0-9a-f]{6})?'

/**
 * Nome do arquivo (sem extensão). A principal é uma só e não leva número; galeria, plantas e prévias
 * levam número de dois dígitos (`-01`), contados à parte. As plantas começam com "planta-de-", as
 * prévias com "previa-", os prints de clientes com "depoimento-" e as obras de clientes com "obra-". Toda imagem nova termina com o sufixo do arquivo (`-a1b2c3`): trocar a foto
 * muda o endereço, e por isso o Storage pode guardá-la em cache por um ano. As imagens gravadas
 * antes não têm sufixo.
 */
export function nomeDaImagem(
  papel: PapelDoArquivo,
  dados: DadosDoNomeDaImagem,
  numero: number | null,
  sufixo: string,
): string {
  const base = nomeBaseDaImagem(dados)
  const comNumero =
    !ehImagemComNumero(papel) || numero === null ? base : `${base}-${doisDigitos(numero)}`
  const prefixo = PREFIXO_DO_NOME[papel] ?? ''
  return `${prefixo}${comNumero}-${sufixo}`
}

const PREFIXO_DO_NOME: Partial<Record<PapelDoArquivo, string>> = {
  planta: 'planta-de-',
  previa: 'previa-',
  depoimento: 'depoimento-',
  obra: 'obra-',
}

/** Caminho de uma imagem: a pasta do projeto e do papel continuam controladas pelo app. */
export const caminhoDaImagem = (
  projetoId: string,
  papel: PapelDoArquivo,
  nome: string,
  extensao: string,
) => `${projetoId}/${papel}/${nome}.${extensao}`

const caminhoSemExtensao = (caminho: string) => caminho.replace(/\.[^./]+$/, '')

/**
 * Número de dois dígitos ou mais do nome, com ou sem o sufixo (`.../sobrado-10x20-02.webp` e
 * `.../sobrado-10x20-02-a1b2c3.webp` → 2), ou `null`.
 */
export function numeroDoCaminho(caminho: string): number | null {
  const achado = new RegExp(`-(\\d{2,4})${SUFIXO_NO_FIM}$`).exec(caminhoSemExtensao(caminho))
  return achado?.[1] ? Number(achado[1]) : null
}

/**
 * Os próximos `quantidade` números livres (1, 2, 3...), pulando os que já estão ocupados. Compara só
 * o número: como os nomes novos têm sufixo e os antigos não, é o número que diz se `-02` já existe.
 */
export function proximosNumerosLivres(quantidade: number, ocupados: ReadonlySet<number>): number[] {
  const livres: number[] = []
  for (let numero = 1; livres.length < quantidade && numero <= 9999; numero++) {
    if (!ocupados.has(numero)) livres.push(numero)
  }
  return livres
}

// ── Duplicar projeto ─────────────────────────────────────────────────────────────────────────────

/**
 * Monta a cópia de um projeto: os mesmos dados com o título "Cópia de …", e ids novos para tudo
 * que tem id próprio (complementares, pavimentos, itens da planta e arquivos), já religados entre si.
 * As legendas das obras seguem a foto pelo id novo. As imagens mantêm o número que tinham no nome.
 */
export function planejarCopia(
  original: CadastroCompletoDoBanco,
  novoId: () => string,
): PlanoDeCopia {
  const idsDosComplementares = new Map(original.complementares.map((item) => [item.id, novoId()]))
  const idsDosPavimentos = new Map(original.plantaHumanizada.map((item) => [item.id, novoId()]))

  // Um arquivo preso a um complementar ou pavimento que não existe mais não entra na cópia.
  const arquivos = original.arquivos.flatMap((origem) => {
    const complementarId = origem.complementarId
      ? idsDosComplementares.get(origem.complementarId)
      : null
    const pavimentoId = origem.pavimentoId ? idsDosPavimentos.get(origem.pavimentoId) : null
    if (complementarId === undefined || pavimentoId === undefined) return []
    return [{ origem, id: novoId(), complementarId, pavimentoId, numero: null as number | null }]
  })
  numerarCopias(arquivos)

  const idsDosArquivos = new Map(arquivos.map((arquivo) => [arquivo.origem.id, arquivo.id]))
  const cadastro: CadastroGravavel = {
    ...original,
    titulo: `Cópia de ${original.titulo}`.slice(0, LIMITES.tituloMax),
    obrasClientes: original.obrasClientes.flatMap((obra) => {
      const arquivoId = idsDosArquivos.get(obra.arquivoId)
      return arquivoId ? [{ ...obra, arquivoId }] : []
    }),
  }

  return {
    cadastro,
    complementares: original.complementares.map((item) => ({
      ...item,
      id: idsDosComplementares.get(item.id) as string,
    })),
    pavimentos: original.plantaHumanizada.map((pavimento) => ({
      ...pavimento,
      id: idsDosPavimentos.get(pavimento.id) as string,
      itens: pavimento.itens.map((item) => ({ ...item, id: novoId() })),
    })),
    arquivos,
  }
}

/** Cada imagem numerada mantém o número do original; sem número (ou repetido), ganha o próximo livre. */
function numerarCopias(arquivos: ArquivoACopiar[]) {
  const papeis = new Set(arquivos.map((arquivo) => arquivo.origem.papel))
  for (const papel of papeis) {
    if (!ehImagemComNumero(papel)) continue
    const doPapel = arquivos.filter((arquivo) => arquivo.origem.papel === papel)
    const ocupados = new Set<number>()
    const semNumero: ArquivoACopiar[] = []
    for (const arquivo of doPapel.sort((a, b) => a.origem.ordem - b.origem.ordem)) {
      const numero = numeroDoCaminho(arquivo.origem.caminho)
      if (numero !== null && !ocupados.has(numero)) {
        ocupados.add(numero)
        arquivo.numero = numero
      } else {
        semNumero.push(arquivo)
      }
    }
    const livres = proximosNumerosLivres(semNumero.length, ocupados)
    semNumero.forEach((arquivo, indice) => (arquivo.numero = livres[indice] ?? null))
  }
}

/** Onde a cópia do arquivo fica no projeto novo: mesmo padrão de nome de um envio comum. */
export function destinoDaCopia(
  projetoId: string,
  arquivo: ArquivoACopiar,
  dados: DadosDoNomeDaImagem,
): DestinoDeArquivo {
  const { papel, caminho } = arquivo.origem
  const extensao = extensaoDe(caminho)
  const novoCaminho = ehImagem(papel)
    ? caminhoDaImagem(
        projetoId,
        papel,
        nomeDaImagem(papel, dados, arquivo.numero, sufixoDaImagem(arquivo.id)),
        extensao,
      )
    : caminhoDoArquivo(projetoId, papel, arquivo.id, extensao)
  return { acesso: acessoDoPapel(papel), caminho: novoCaminho }
}

/**
 * Texto alternativo da imagem: "Sobrado 10x20 com 3 quartos" (fotos) ou "Planta baixa de sobrado 10x20
 * com 3 quartos" (plantas). `null` se o cadastro não tem nenhum dado para descrever: quem chama usa o
 * texto de antes.
 */
export function textoAlternativoDaImagem(
  dados: DadosDoNomeDaImagem,
  tipo: 'foto' | 'planta',
): string | null {
  const categoria = categoriaDoNome(dados.categoria)?.singular
  const terreno = terrenoNoNome(dados)?.replace(/-/g, ',')
  const quartos = quartosPorExtenso(dados)
  if (!categoria && !terreno && !quartos) return null

  const descricao = [categoria ?? 'Projeto', terreno, quartos ? `com ${quartos}` : null]
    .filter(Boolean)
    .join(' ')
  if (tipo === 'foto') return descricao
  return `Planta baixa de ${descricao.charAt(0).toLowerCase()}${descricao.slice(1)}`
}

// `formatoConfere` (conferência binária real do conteúdo) mora em `services/upload/assinaturas`:
// também serve a biblioteca de arquivos de exemplo, então foi promovida para lá (reexportada abaixo
// para quem já importava daqui).
export { formatoConfere } from '@/services/upload/assinaturas'

// ── Arquivos do formulário ───────────────────────────────────────────────────────────────────────

/** De onde sai a lista de arquivos: vale para os dados do formulário e para o que vai ao servidor. */
type FontesDeArquivo<A extends MetaArquivo & { id: string }> = {
  imagemPrincipal: A | null
  imagens: A[]
  imagensPrevia: A[]
  imagensDepoimento: A[]
  imagensObra: A[]
  plantaHumanizada: { id: string; imagem: A | null }[]
  entregaArquivos: A[]
  complementares: { id: string; pdf: A | null }[]
}

export type ArquivoDoFormulario<A> = {
  papel: PapelDoArquivo
  arquivo: A
  /** Posição dentro da própria lista (imagens, pavimentos...). */
  ordem: number
  complementarId: string | null
  /** Pavimento a que a imagem pertence (só o papel `planta`). */
  pavimentoId: string | null
}

/** Todos os arquivos do projeto, cada um com o papel, a posição e o vínculo. */
export function listarArquivosDoFormulario<A extends MetaArquivo & { id: string }>(
  dados: FontesDeArquivo<A>,
): ArquivoDoFormulario<A>[] {
  const lista: ArquivoDoFormulario<A>[] = []
  const incluir = (
    papel: PapelDoArquivo,
    arquivo: A,
    ordem: number,
    extra?: { complementarId?: string; pavimentoId?: string },
  ) =>
    lista.push({
      papel,
      arquivo,
      ordem,
      complementarId: extra?.complementarId ?? null,
      pavimentoId: extra?.pavimentoId ?? null,
    })

  if (dados.imagemPrincipal) incluir('principal', dados.imagemPrincipal, 0)
  dados.imagens.forEach((imagem, indice) => incluir('galeria', imagem, indice))
  dados.imagensPrevia.forEach((imagem, indice) => incluir('previa', imagem, indice))
  dados.imagensDepoimento.forEach((imagem, indice) => incluir('depoimento', imagem, indice))
  dados.imagensObra.forEach((imagem, indice) => incluir('obra', imagem, indice))
  dados.plantaHumanizada.forEach((pavimento, indice) => {
    if (pavimento.imagem) incluir('planta', pavimento.imagem, indice, { pavimentoId: pavimento.id })
  })
  dados.entregaArquivos.forEach((anexo, indice) => incluir('entrega', anexo, indice))
  dados.complementares.forEach((complementar) => {
    if (complementar.pdf) {
      incluir('complementar_pdf', complementar.pdf, 0, { complementarId: complementar.id })
    }
  })
  return lista
}

const paraArquivoDoPayload = (
  arquivo: ArquivoEscolhido,
  salvos: ReadonlySet<string>,
): ArquivoDoPayload => ({
  id: arquivo.id,
  nomeArquivo: arquivo.nomeArquivo,
  tamanho: arquivo.tamanho,
  tipo: arquivo.tipo,
  // Sem o `File` é porque veio do banco; com ele, só conta se já foi enviado nesta sessão.
  salvo: !arquivo.arquivo || salvos.has(arquivo.id),
})

/** O que o formulário manda ao servidor: os mesmos dados, sem o `File` e sem a prévia. */
export function montarPayload(dados: DadosProjeto, salvos: ReadonlySet<string>): PayloadProjeto {
  const doPayload = (arquivo: ArquivoEscolhido) => paraArquivoDoPayload(arquivo, salvos)
  return {
    ...dados,
    imagemPrincipal: dados.imagemPrincipal ? doPayload(dados.imagemPrincipal) : null,
    imagens: dados.imagens.map(doPayload),
    imagensPrevia: dados.imagensPrevia.map(doPayload),
    imagensDepoimento: dados.imagensDepoimento.map(doPayload),
    imagensObra: dados.imagensObra.map(doPayload),
    plantaHumanizada: dados.plantaHumanizada.map((pavimento) => ({
      ...pavimento,
      imagem: pavimento.imagem ? doPayload(pavimento.imagem) : null,
    })),
    entregaArquivos: dados.entregaArquivos.map(doPayload),
    complementares: dados.complementares.map((complementar) => ({
      ...complementar,
      pdf: complementar.pdf ? doPayload(complementar.pdf) : null,
    })),
    // Nome e código servem só para a tela; ao servidor vai o id.
    variacoesManuais: dados.variacoesManuais.map((projeto) => projeto.id),
    produtosLigados: dados.produtosLigados.map((produto) => produto.id),
  }
}

/** O que falta enviar ao Storage para o projeto poder ser publicado. */
export function arquivosQueFaltam(estado: EstadoParaPublicar): string[] {
  const tem = (papel: PapelDoArquivo) => estado.arquivos.some((arquivo) => arquivo.papel === papel)
  const faltas: string[] = []
  if (!tem('principal')) faltas.push('a imagem principal')
  if (!tem('galeria')) faltas.push('as imagens do projeto')
  if (!tem('entrega') && !estado.entregaLink) faltas.push('os arquivos da entrega')
  const semPdf = estado.complementares.some(
    (complementar) =>
      complementar.entrega === 'pdf' &&
      !estado.arquivos.some(
        (arquivo) =>
          arquivo.papel === 'complementar_pdf' && arquivo.complementarId === complementar.id,
      ),
  )
  if (semPdf) faltas.push('o PDF de um complementar')
  const semImagem = estado.plantaHumanizada.some(
    (pavimento) =>
      !estado.arquivos.some(
        (arquivo) => arquivo.papel === 'planta' && arquivo.pavimentoId === pavimento.id,
      ),
  )
  if (semImagem) faltas.push('a imagem de um pavimento da Planta Humanizada')
  return faltas
}

// ── Planta humanizada ───────────────────────────────────────────────────────────────────────────

/** Nome padrão de um pavimento pela posição (1-indexado): "Pavimento 1", "Pavimento 2"... */
export const nomePadraoPavimento = (indice: number) => `Pavimento ${indice + 1}`

/** Próximo número de bolinha sugerido: o maior já usado nos itens do pavimento, mais um. */
export function sugerirProximoNumero(itens: readonly ItemDaPlanta[]): string {
  const usados = itens
    .map((item) => Number(item.numeroBolinha))
    .filter((numero) => Number.isInteger(numero) && numero > 0)
  const proximo = usados.length > 0 ? Math.max(...usados) + 1 : 1
  return proximo <= LIMITES.numeroBolinhaMax ? String(proximo) : ''
}

/** Uma linha entendida do texto colado: nome e, se achou um número no fim da linha, a metragem. */
export type LinhaColada = { nome: string; metragem: string }

// Nome + um número no fim (vírgula ou ponto decimal), opcionalmente seguido de "m²"/"m2".
const LINHA_COLADA_REGEX = /^(.*?)[\s:-]+(\d{1,4}(?:[.,]\d{1,2})?)\s*(?:m[²2])?$/i

/**
 * Lê o texto colado no "Colar lista" (uma linha por item, ex.: "Sala 24,36") e devolve uma prévia
 * para o usuário confirmar antes de adicionar. Linha sem número reconhecível vira só um nome (ex.:
 * título de um grupo, como "Área externa"); linhas em branco são ignoradas.
 */
export function parsearListaColada(texto: string): LinhaColada[] {
  return texto
    .split('\n')
    .map((linha) => linha.trim())
    .filter((linha) => linha !== '')
    .map((linha) => {
      const encontrado = linha.match(LINHA_COLADA_REGEX)
      const nome = encontrado?.[1]
      const numero = encontrado?.[2]
      if (!nome || !numero) return { nome: semSimbolos(linha), metragem: '' }
      return { nome: semSimbolos(nome.trim()), metragem: numero.replace('.', ',') }
    })
    .filter((linha) => linha.nome !== '')
}

// ── Gravação ─────────────────────────────────────────────────────────────────────────────────────

const textoOuNulo = (texto: string) => {
  const limpo = texto.trim()
  return limpo === '' ? null : limpo
}

const simNaoParaBoolean = (valor: SimNao) => (valor === '' ? null : valor === 'sim')

/** Dados já conferidos, no formato do banco: preço em centavos, número de verdade, vazio como `null`. */
export function montarCadastro(dados: PayloadProjeto): CadastroGravavel {
  return {
    titulo: dados.titulo.trim(),
    codigoYoutube: textoOuNulo(dados.codigoYoutube.toUpperCase()),
    categoria: textoOuNulo(dados.categoria),
    estilo: textoOuNulo(dados.estilo),
    precoCentavos: lerPrecoEmCentavos(dados.precoNormal),
    precoPromocionalCentavos: lerPrecoEmCentavos(dados.precoPromocional),
    resumo: textoOuNulo(dados.resumo),
    descricao: textoOuNulo(dados.descricao),
    ambientes: textoOuNulo(dados.ambientes),
    indicadoPara: textoOuNulo(dados.indicadoPara),
    aplicacoes: textoOuNulo(dados.aplicacoes),
    perfilTerreno: textoOuNulo(dados.perfilTerreno),
    familiaCapacidade: lerNumero(dados.familiaCapacidade),
    tags: dados.tags.map((tag) => tag.trim()),
    videoUrl: textoOuNulo(dados.videoUrl),
    checkoutUrl: textoOuNulo(dados.checkoutUrl),
    larguraM: lerNumero(dados.larguraTerreno),
    profundidadeM: lerNumero(dados.profundidadeTerreno),
    areaConstruidaM2: lerNumero(dados.areaConstruida),
    quartos: lerNumero(dados.quartos),
    suites: lerNumero(dados.suites),
    suiteMaster: lerNumero(dados.suiteMaster),
    banheiros: lerNumero(dados.banheiros),
    lavabo: lerNumero(dados.lavabo),
    vagas: lerNumero(dados.vagas),
    pavimentos: lerNumero(dados.pavimentos),
    piscina: simNaoParaBoolean(dados.piscina),
    areaGourmet: simNaoParaBoolean(dados.areaGourmet),
    itens: dados.itens.map((item) => item.trim()),
    entregaLink: textoOuNulo(dados.entregaLink),
    comentariosClientes: dados.comentariosClientes.map((comentario) => ({
      nota: comentario.nota,
      texto: comentario.texto.trim(),
      nome: comentario.nome.trim(),
      cidade: comentario.cidade.trim(),
    })),
    obrasClientes: montarObras(dados.imagensObra, dados.legendasObra),
    // A nota só existe junto com a quantidade de clientes (a faixa some sem ela).
    provaSocialClientes: lerNumero(dados.provaSocialClientes),
    provaSocialNota: lerNumero(dados.provaSocialClientes) ? lerNumero(dados.provaSocialNota) : null,
  }
}

/**
 * Legendas das fotos de obras, na ordem das fotos: só as fotos que existem (a legenda de uma foto
 * removida fica de fora) e só as que têm algo preenchido. Vazio vira `null`.
 */
export function montarObras(
  imagens: readonly { id: string }[],
  legendas: Readonly<Record<string, LegendaDaObra>>,
): ObraGravavel[] {
  return imagens.flatMap((imagem) => {
    const legenda = legendas[imagem.id]
    const etapa = textoOuNulo(legenda?.etapa ?? '')
    const cidade = textoOuNulo(legenda?.cidade ?? '')
    return etapa || cidade ? [{ arquivoId: imagem.id, etapa, cidade }] : []
  })
}

export function montarComplementares(dados: DadosValidaveis): ComplementarGravavel[] {
  return dados.complementares.map((complementar, indice) => ({
    id: complementar.id,
    titulo: textoOuNulo(complementar.titulo),
    valorCentavos: lerPrecoEmCentavos(complementar.valor),
    descricao: textoOuNulo(complementar.descricao),
    entrega: complementar.entrega === '' ? null : complementar.entrega,
    link: complementar.entrega === 'link' ? textoOuNulo(complementar.link) : null,
    checkoutUrl: textoOuNulo(complementar.checkoutUrl),
    icone: textoOuNulo(complementar.icone),
    ordem: indice,
  }))
}

/** Dados dos pavimentos (aba "Planta Humanizada") já conferidos, no formato do banco. A imagem de
 *  cada um viaja à parte, pelo mesmo caminho dos outros arquivos (`listarArquivosDoFormulario`). */
export function montarPavimentos(dados: DadosValidaveis): PavimentoGravavel[] {
  return dados.plantaHumanizada.map((pavimento, indice) => ({
    id: pavimento.id,
    nome: textoOuNulo(pavimento.nome),
    ordem: indice,
    itens: pavimento.itens.map((item, indiceDoItem) => ({
      id: item.id,
      nome: item.nome.trim(),
      metragemM2: lerNumero(item.metragem),
      numeroBolinha: item.numeroBolinha.trim() === '' ? null : Number(item.numeroBolinha),
      ordem: indiceDoItem,
    })),
  }))
}

// ── Edição (banco → formulário) ─────────────────────────────────────────────────────────────────

/** Inverso de `lerPrecoEmCentavos`: 129990 → "1299,90". */
const centavosParaTexto = (centavos: number | null) =>
  centavos === null ? '' : (centavos / 100).toFixed(2).replace('.', ',')

/** Inverso de `lerNumero`. */
const numeroParaTexto = (numero: number | null) =>
  numero === null ? '' : String(numero).replace('.', ',')

/** Inverso de `simNaoParaBoolean`. */
const booleanParaSimNao = (valor: boolean | null): SimNao =>
  valor === null ? '' : valor ? 'sim' : 'nao'

/** Arquivo já gravado, no formato que os campos do formulário esperam: sem `File` (dado de exibição). */
function paraArquivoEscolhido(arquivo: ArquivoCompletoDoBanco): ArquivoEscolhido {
  return {
    id: arquivo.id,
    nomeArquivo: arquivo.nomeOriginal,
    tamanho: arquivo.tamanhoBytes,
    tipo: arquivo.tipoMime,
  }
}

function paraImagem(arquivo: ArquivoCompletoDoBanco, url: string): ImagemProjeto {
  return { ...paraArquivoEscolhido(arquivo), url }
}

/**
 * Dados gravados de um projeto, no formato do formulário (`DadosProjeto`), para abrir a tela de
 * edição. Inverso de `montarCadastro`/`montarComplementares`. `urlDoArquivo` resolve a URL de
 * exibição de cada imagem — só as imagens precisam: PDF e outros anexos só mostram nome e tamanho
 * (ver `ListaDeAnexos`), por isso a função continua pura e testável sem Storage de verdade.
 */
export function paraDadosProjeto(
  cadastro: CadastroCompletoDoBanco,
  urlDoArquivo: (arquivo: ArquivoCompletoDoBanco) => string,
): DadosProjeto {
  const porOrdem = (a: ArquivoCompletoDoBanco, b: ArquivoCompletoDoBanco) => a.ordem - b.ordem
  const doPapel = (papel: PapelDoArquivo) =>
    cadastro.arquivos.filter((arquivo) => arquivo.papel === papel).sort(porOrdem)
  const pdfDoComplementar = (complementarId: string) =>
    cadastro.arquivos.find(
      (arquivo) =>
        arquivo.papel === 'complementar_pdf' && arquivo.complementarId === complementarId,
    )

  const principal = doPapel('principal')[0]
  const imagemDoPavimento = (pavimentoId: string) =>
    doPapel('planta').find((arquivo) => arquivo.pavimentoId === pavimentoId)

  const pavimentos: PavimentoProjeto[] = cadastro.plantaHumanizada
    .slice()
    .sort((a, b) => a.ordem - b.ordem)
    .map((pavimento) => {
      const imagem = imagemDoPavimento(pavimento.id)
      return {
        id: pavimento.id,
        nome: pavimento.nome ?? '',
        imagem: imagem ? paraImagem(imagem, urlDoArquivo(imagem)) : null,
        itens: pavimento.itens
          .slice()
          .sort((a, b) => a.ordem - b.ordem)
          .map((item): ItemDaPlanta => ({
            id: item.id,
            nome: item.nome,
            metragem: numeroParaTexto(item.metragemM2),
            numeroBolinha: item.numeroBolinha === null ? '' : String(item.numeroBolinha),
          })),
      }
    })

  const complementares: ComplementarProjeto[] = cadastro.complementares
    .slice()
    .sort((a, b) => a.ordem - b.ordem)
    .map((complementar) => {
      const pdf = pdfDoComplementar(complementar.id)
      return {
        id: complementar.id,
        titulo: complementar.titulo ?? '',
        valor: centavosParaTexto(complementar.valorCentavos),
        descricao: complementar.descricao ?? '',
        entrega: complementar.entrega ?? '',
        link: complementar.link ?? '',
        checkoutUrl: complementar.checkoutUrl ?? '',
        icone: complementar.icone ?? '',
        pdf: pdf ? paraArquivoEscolhido(pdf) : null,
      }
    })

  return {
    titulo: cadastro.titulo,
    codigoYoutube: cadastro.codigoYoutube ?? '',
    precoNormal: centavosParaTexto(cadastro.precoCentavos),
    precoPromocional: centavosParaTexto(cadastro.precoPromocionalCentavos),
    categoria: cadastro.categoria ?? '',
    estilo: cadastro.estilo ?? '',
    resumo: cadastro.resumo ?? '',
    descricao: cadastro.descricao ?? '',
    ambientes: cadastro.ambientes ?? '',
    indicadoPara: cadastro.indicadoPara ?? '',
    aplicacoes: cadastro.aplicacoes ?? '',
    perfilTerreno: cadastro.perfilTerreno ?? '',
    familiaCapacidade: numeroParaTexto(cadastro.familiaCapacidade),
    tags: [...cadastro.tags],
    videoUrl: cadastro.videoUrl ?? '',
    checkoutUrl: cadastro.checkoutUrl ?? '',
    imagemPrincipal: principal ? paraImagem(principal, urlDoArquivo(principal)) : null,
    imagens: doPapel('galeria').map((arquivo) => paraImagem(arquivo, urlDoArquivo(arquivo))),
    imagensPrevia: doPapel('previa').map((arquivo) => paraImagem(arquivo, urlDoArquivo(arquivo))),
    imagensDepoimento: doPapel('depoimento').map((arquivo) =>
      paraImagem(arquivo, urlDoArquivo(arquivo)),
    ),
    provaSocialClientes: numeroParaTexto(cadastro.provaSocialClientes),
    provaSocialNota: numeroParaTexto(cadastro.provaSocialNota),
    imagensObra: doPapel('obra').map((arquivo) => paraImagem(arquivo, urlDoArquivo(arquivo))),
    legendasObra: Object.fromEntries(
      cadastro.obrasClientes.map((obra) => [
        obra.arquivoId,
        { etapa: obra.etapa ?? '', cidade: obra.cidade ?? '' },
      ]),
    ),
    // O banco não guarda id do comentário (a ordem da lista basta); a tela só precisa de uma chave.
    comentariosClientes: cadastro.comentariosClientes.map((comentario, indice) => ({
      id: `comentario-${indice}`,
      ...comentario,
    })),
    plantaHumanizada: pavimentos,
    larguraTerreno: numeroParaTexto(cadastro.larguraM),
    profundidadeTerreno: numeroParaTexto(cadastro.profundidadeM),
    areaConstruida: numeroParaTexto(cadastro.areaConstruidaM2),
    quartos: numeroParaTexto(cadastro.quartos),
    suites: numeroParaTexto(cadastro.suites),
    suiteMaster: numeroParaTexto(cadastro.suiteMaster),
    banheiros: numeroParaTexto(cadastro.banheiros),
    lavabo: numeroParaTexto(cadastro.lavabo),
    vagas: numeroParaTexto(cadastro.vagas),
    pavimentos: numeroParaTexto(cadastro.pavimentos),
    piscina: booleanParaSimNao(cadastro.piscina),
    areaGourmet: booleanParaSimNao(cadastro.areaGourmet),
    itens: [...cadastro.itens],
    arquivosExemplo: [...cadastro.arquivosExemplo],
    complementares,
    variacoesManuais: [...cadastro.variacoesManuais],
    // Carregados à parte (cadastro de produtos), em `buscarProjetoParaEditar`.
    produtosLigados: [],
    entregaArquivos: doPapel('entrega').map(paraArquivoEscolhido),
    entregaLink: cadastro.entregaLink ?? '',
  }
}
