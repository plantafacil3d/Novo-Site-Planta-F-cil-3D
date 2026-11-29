'use server'

import { revalidatePath, revalidateTag } from 'next/cache'
import { z } from 'zod'

import { afiliadoAdminRepository } from '@/repositories/afiliados-admin'
import { authService } from '@/services/auth'
import { fileStorage } from '@/services/storage'
import { extensaoDe } from '@/services/upload/arquivos'
import { formatoConfere } from '@/services/upload/assinaturas'
import { AppError } from '@/types/erro'

import { LIMITES_AFILIACAO, TAG_AFILIADOS, caminhoDaFoto } from './rules'
import {
  schemaCaminhoDaFoto,
  schemaFoto,
  schemaOrdemDosIdiomas,
  schemaSalvarIdioma,
  schemaVideoDoTopo,
} from './schemas'
import type {
  FotoAutorizada,
  FotoDoTopoAdmin,
  ResultadoAfiliacao,
  VideoDoTopoGravado,
} from './types'

// Server Actions são endpoints públicos (skill `seguranca` §9.1): cada uma confere o administrador
// aqui e valida tudo que recebe, sem confiar no formulário que a chamou. O banco (RLS) e o Storage
// (policies) conferem de novo. O caminho da foto é gerado aqui, nunca vem do navegador.

const naoAutorizado = {
  ok: false,
  mensagem: 'Sua sessão expirou. Entre novamente para continuar.',
} as const

const falha = (mensagem: string) => ({ ok: false, mensagem }) as const

async function rodarComoAdmin<T extends object>(
  agir: () => Promise<ResultadoAfiliacao<T>>,
): Promise<ResultadoAfiliacao<T>> {
  const usuario = await authService.usuarioAtual()
  if (!usuario?.ehAdmin) return naoAutorizado

  try {
    return await agir()
  } catch (erro) {
    // A mensagem para o navegador continua genérica (skill `seguranca` §8); isto é só o log.
    console.error(erro)
    const mensagem =
      erro instanceof AppError ? erro.message : 'Não foi possível concluir a operação.'
    return falha(mensagem)
  }
}

const schemaId = z.uuid()
const EXTENSAO_DO_TIPO = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' } as const

/** Mudou o que a página mostra: renova `/afiliados` e a tela do painel. */
function renovarTelas() {
  revalidateTag(TAG_AFILIADOS, { expire: 0 })
  revalidatePath('/admin/afiliados')
}

const apagarFoto = (caminho: string) =>
  fileStorage.remover([{ acesso: 'publico', caminho }]).catch((erro: unknown) => {
    console.error('Foto do topo de afiliados não foi apagada do armazenamento:', erro)
  })

// ── Idiomas ──────────────────────────────────────────────────────────────────────────────────────

/** Cria ou atualiza um idioma com seus links (na ordem da tela). */
export async function salvarIdioma(entrada: unknown): Promise<ResultadoAfiliacao<{ id: string }>> {
  return rodarComoAdmin<{ id: string }>(async () => {
    const lido = schemaSalvarIdioma.safeParse(entrada)
    if (!lido.success) return falha(lido.error.issues[0]?.message ?? 'Dados inválidos.')
    const { id, ...idioma } = lido.data

    const mesmoNome = await afiliadoAdminRepository.buscarIdPorNome(idioma.nome)
    if (mesmoNome && mesmoNome !== id) return falha('Este idioma já existe.')

    if (id) {
      const existia = await afiliadoAdminRepository.atualizar(id, idioma)
      if (!existia) return falha('Este idioma não existe mais.')
      renovarTelas()
      return { ok: true, mensagem: 'Idioma salvo.', id }
    }

    const idiomas = await afiliadoAdminRepository.listarIdiomas()
    if (idiomas.length >= LIMITES_AFILIACAO.idiomasMax) {
      return falha(`Você já tem ${LIMITES_AFILIACAO.idiomasMax} idiomas, o máximo.`)
    }
    // O idioma novo entra por último na página.
    const novoId = await afiliadoAdminRepository.criar(idioma, idiomas.length)
    renovarTelas()
    return { ok: true, mensagem: 'Idioma salvo.', id: novoId }
  })
}

/** Apaga o idioma e todos os links dele. */
export async function excluirIdioma(id: unknown): Promise<ResultadoAfiliacao> {
  return rodarComoAdmin<object>(async (): Promise<ResultadoAfiliacao> => {
    const lido = schemaId.safeParse(id)
    if (!lido.success) return falha('Idioma inválido.')
    const apagou = await afiliadoAdminRepository.excluir(lido.data)
    if (!apagou) return falha('Este idioma não existe mais.')
    renovarTelas()
    return { ok: true, mensagem: 'Idioma excluído.' }
  })
}

/** Nova ordem dos botões de idioma na página. Precisa ter exatamente os idiomas cadastrados. */
export async function reordenarIdiomas(ids: unknown): Promise<ResultadoAfiliacao> {
  return rodarComoAdmin<object>(async (): Promise<ResultadoAfiliacao> => {
    const lido = schemaOrdemDosIdiomas.safeParse(ids)
    if (!lido.success) return falha('Ordem inválida.')
    const atuais = await afiliadoAdminRepository.listarIdiomas()
    const mesmos =
      atuais.length === lido.data.length && atuais.every((idioma) => lido.data.includes(idioma.id))
    if (!mesmos) return falha('A lista mudou em outra aba. Recarregue a página.')
    await afiliadoAdminRepository.reordenar(lido.data)
    renovarTelas()
    return { ok: true, mensagem: 'Ordem salva.' }
  })
}

// ── Foto do topo ─────────────────────────────────────────────────────────────────────────────────

/** Confere a foto escolhida e autoriza o navegador a enviá-la direto ao armazenamento. */
export async function prepararFotoDoTopo(
  entrada: unknown,
): Promise<ResultadoAfiliacao<FotoAutorizada>> {
  return rodarComoAdmin<FotoAutorizada>(async () => {
    const lido = schemaFoto.safeParse(entrada)
    if (!lido.success) return falha(lido.error.issues[0]?.message ?? 'Foto inválida.')

    const tipoDoConteudo = lido.data.tipo
    const caminho = caminhoDaFoto(crypto.randomUUID(), EXTENSAO_DO_TIPO[tipoDoConteudo])
    const envio = await fileStorage.autorizarEnvio({ acesso: 'publico', caminho, tipoDoConteudo })
    return { ok: true, mensagem: 'Envio autorizado.', envio, caminho }
  })
}

/** A foto chegou, tem o tamanho permitido e é mesmo uma imagem do formato do nome? Grava e troca. */
export async function salvarFotoDoTopo(
  caminho: unknown,
): Promise<ResultadoAfiliacao<{ foto: FotoDoTopoAdmin }>> {
  return rodarComoAdmin<{ foto: FotoDoTopoAdmin }>(async () => {
    const lido = schemaCaminhoDaFoto.safeParse(caminho)
    if (!lido.success) return falha('Foto inválida.')

    const destino = { acesso: 'publico' as const, caminho: lido.data }
    const noStorage = await fileStorage.inspecionar(destino)
    if (!noStorage) return falha('A foto não chegou ao armazenamento. Escolha a foto de novo.')
    const valida =
      noStorage.tamanho <= LIMITES_AFILIACAO.fotoBytesMax &&
      formatoConfere(extensaoDe(lido.data), noStorage.inicio)
    if (!valida) {
      await apagarFoto(lido.data)
      return falha('A foto enviada não é uma imagem válida (JPG, PNG ou WEBP, até 2 MB).')
    }

    const anterior = await afiliadoAdminRepository.lerFotoDoTopo()
    await afiliadoAdminRepository.gravarFotoDoTopo(lido.data)
    if (anterior && anterior.caminho !== lido.data) await apagarFoto(anterior.caminho)

    renovarTelas()
    const foto = await afiliadoAdminRepository.lerFotoDoTopo()
    return { ok: true, mensagem: 'Foto do topo trocada.', foto }
  })
}

// ── Vídeo do topo ────────────────────────────────────────────────────────────────────────────────

/** Grava o link do YouTube, o texto de incentivo e o que aparece no topo (vídeo ou foto). */
export async function salvarVideoDoTopo(
  entrada: unknown,
): Promise<ResultadoAfiliacao<{ video: VideoDoTopoGravado }>> {
  return rodarComoAdmin<{ video: VideoDoTopoGravado }>(async () => {
    const lido = schemaVideoDoTopo.safeParse(entrada)
    if (!lido.success) return falha(lido.error.issues[0]?.message ?? 'Dados inválidos.')
    await afiliadoAdminRepository.gravarVideoDoTopo(lido.data)
    renovarTelas()
    return { ok: true, mensagem: 'Topo da página salvo.', video: lido.data }
  })
}

/** Volta à foto padrão e apaga a foto escolhida antes. */
export async function usarFotoPadraoDoTopo(): Promise<ResultadoAfiliacao> {
  return rodarComoAdmin<object>(async (): Promise<ResultadoAfiliacao> => {
    const anterior = await afiliadoAdminRepository.lerFotoDoTopo()
    await afiliadoAdminRepository.gravarFotoDoTopo(null)
    if (anterior) await apagarFoto(anterior.caminho)
    renovarTelas()
    return { ok: true, mensagem: 'A página voltou a usar a foto padrão.' }
  })
}
