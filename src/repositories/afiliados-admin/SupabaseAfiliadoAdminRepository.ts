import 'server-only'

import type { PostgrestError } from '@supabase/supabase-js'

import {
  LIMITES_AFILIACAO,
  type FotoDoTopoAdmin,
  type IdiomaGravavel,
  type IdiomaParaEditar,
  type LinhaIdiomaAdmin,
  type LinkGravavel,
  type VideoDoTopoGravado,
} from '@/features/afiliados-cadastro'
import { criarClienteServidor } from '@/lib/supabase/server'
import { fileStorage } from '@/services/storage'
import { AppError } from '@/types/erro'

import type { AfiliadoAdminRepository } from './AfiliadoAdminRepository'

type Cliente = Awaited<ReturnType<typeof criarClienteServidor>>

function traduzir(erro: PostgrestError): AppError {
  // 23505 = nome repetido; 42501 = negado pelas policies; 23514 = passou de um limite da tabela.
  if (erro.code === '23505') return new AppError('conflito', 'Este idioma já existe.')
  if (erro.code === '42501')
    return new AppError('sem_permissao', 'Você não tem permissão para isso.')
  if (erro.code === '23514')
    return new AppError('dados_invalidos', 'Algum dado passou do limite permitido.')
  return new AppError('falha_inesperada', 'Não foi possível concluir a operação.')
}

/** Escapa os curingas do `like`: o nome vale só como texto (busca exata, sem maiúsculas). */
const comoTextoExato = (texto: string) => texto.replace(/[\\%_]/g, '\\$&')

/**
 * Deixa os links do idioma exatamente como a lista. Só atualiza ids que JÁ são deste idioma (id
 * vindo do navegador não pode mexer no link de outro idioma); o resto entra como link novo. Grava
 * antes e apaga depois: se algo falhar no meio, nenhum link é perdido.
 */
async function sincronizarLinks(supabase: Cliente, idiomaId: string, links: LinkGravavel[]) {
  const { data: atuais, error: erroAoLer } = await supabase
    .from('afiliacao_links')
    .select('id')
    .eq('idioma_id', idiomaId)
    .limit(LIMITES_AFILIACAO.linksPorIdiomaMax * 2)
    .overrideTypes<{ id: string }[], { merge: false }>()
  if (erroAoLer) throw traduzir(erroAoLer)
  const existentes = new Set(atuais.map((linha) => linha.id))

  const linhas = links.map((link, ordem) => ({
    idioma_id: idiomaId,
    titulo: link.titulo,
    url: link.url,
    ordem,
    id: link.id && existentes.has(link.id) ? link.id : null,
  }))
  const mantidos = linhas.flatMap((linha) => (linha.id ? [{ ...linha, id: linha.id }] : []))
  const novos = linhas
    .filter((linha) => !linha.id)
    .map(({ idioma_id, titulo, url, ordem }) => ({ idioma_id, titulo, url, ordem }))

  if (mantidos.length > 0) {
    const { error } = await supabase.from('afiliacao_links').upsert(mantidos, { onConflict: 'id' })
    if (error) throw traduzir(error)
  }
  if (novos.length > 0) {
    const { error } = await supabase.from('afiliacao_links').insert(novos)
    if (error) throw traduzir(error)
  }

  // Apaga os links antigos que saíram da lista (ids lidos do banco antes de gravar; os recém-criados
  // não estão entre eles).
  const mantidosIds = new Set(mantidos.map((linha) => linha.id))
  const removidos = [...existentes].filter((id) => !mantidosIds.has(id))
  if (removidos.length === 0) return
  const { error: erroAoApagar } = await supabase
    .from('afiliacao_links')
    .delete()
    .eq('idioma_id', idiomaId)
    .in('id', removidos)
  if (erroAoApagar) throw traduzir(erroAoApagar)
}

export class SupabaseAfiliadoAdminRepository implements AfiliadoAdminRepository {
  async listarIdiomas(): Promise<LinhaIdiomaAdmin[]> {
    const supabase = await criarClienteServidor()
    const { data, error } = await supabase
      .from('afiliacao_idiomas')
      .select('id, nome, afiliacao_links(count)')
      .order('ordem', { ascending: true })
      .order('criado_em', { ascending: true })
      .limit(LIMITES_AFILIACAO.idiomasMax)
      .overrideTypes<
        { id: string; nome: string; afiliacao_links: { count: number }[] }[],
        { merge: false }
      >()
    if (error) throw traduzir(error)
    return data.map((linha) => ({
      id: linha.id,
      nome: linha.nome,
      links: linha.afiliacao_links[0]?.count ?? 0,
    }))
  }

  async buscarParaEditar(id: string): Promise<IdiomaParaEditar | null> {
    const supabase = await criarClienteServidor()
    const { data, error } = await supabase
      .from('afiliacao_idiomas')
      .select('id, nome, afiliacao_links (id, titulo, url)')
      .eq('id', id)
      .order('ordem', { referencedTable: 'afiliacao_links', ascending: true })
      .limit(LIMITES_AFILIACAO.linksPorIdiomaMax, { referencedTable: 'afiliacao_links' })
      .maybeSingle<{
        id: string
        nome: string
        afiliacao_links: { id: string; titulo: string; url: string }[]
      }>()
    if (error) throw traduzir(error)
    if (!data) return null
    return { id: data.id, nome: data.nome, links: data.afiliacao_links }
  }

  async buscarIdPorNome(nome: string): Promise<string | null> {
    const supabase = await criarClienteServidor()
    const { data, error } = await supabase
      .from('afiliacao_idiomas')
      .select('id')
      .ilike('nome', comoTextoExato(nome))
      .limit(1)
      .maybeSingle<{ id: string }>()
    if (error) throw traduzir(error)
    return data?.id ?? null
  }

  async criar(idioma: IdiomaGravavel, ordem: number): Promise<string> {
    const supabase = await criarClienteServidor()
    const { data, error } = await supabase
      .from('afiliacao_idiomas')
      .insert({ nome: idioma.nome, ordem })
      .select('id')
      .single<{ id: string }>()
    if (error) throw traduzir(error)

    try {
      await sincronizarLinks(supabase, data.id, idioma.links)
    } catch (erro) {
      // Sem os links o idioma não serve: desfaz para a pessoa poder salvar de novo.
      await supabase.from('afiliacao_idiomas').delete().eq('id', data.id)
      throw erro
    }
    return data.id
  }

  async atualizar(id: string, idioma: IdiomaGravavel): Promise<boolean> {
    const supabase = await criarClienteServidor()
    const { data, error } = await supabase
      .from('afiliacao_idiomas')
      .update({ nome: idioma.nome, atualizado_em: new Date().toISOString() })
      .eq('id', id)
      .select('id')
    if (error) throw traduzir(error)
    if (data.length === 0) return false
    await sincronizarLinks(supabase, id, idioma.links)
    return true
  }

  async excluir(id: string): Promise<boolean> {
    const supabase = await criarClienteServidor()
    const { data, error } = await supabase
      .from('afiliacao_idiomas')
      .delete()
      .eq('id', id)
      .select('id')
    if (error) throw traduzir(error)
    return data.length > 0
  }

  async reordenar(ids: string[]): Promise<void> {
    const supabase = await criarClienteServidor()
    // Poucos idiomas (teto de 20): uma atualização por idioma é simples e suficiente.
    for (const [ordem, id] of ids.entries()) {
      const { error } = await supabase.from('afiliacao_idiomas').update({ ordem }).eq('id', id)
      if (error) throw traduzir(error)
    }
  }

  async lerFotoDoTopo(): Promise<FotoDoTopoAdmin> {
    const supabase = await criarClienteServidor()
    const { data, error } = await supabase
      .from('afiliacao_pagina')
      .select('foto_caminho')
      .eq('id', 1)
      .maybeSingle<{ foto_caminho: string | null }>()
    if (error) throw traduzir(error)
    if (!data?.foto_caminho) return null
    return {
      caminho: data.foto_caminho,
      url: await fileStorage.urlPublica({ acesso: 'publico', caminho: data.foto_caminho }),
    }
  }

  async gravarFotoDoTopo(caminho: string | null): Promise<void> {
    const supabase = await criarClienteServidor()
    const { data, error } = await supabase
      .from('afiliacao_pagina')
      .update({ foto_caminho: caminho, atualizado_em: new Date().toISOString() })
      .eq('id', 1)
      .select('id')
    if (error) throw traduzir(error)
    if (data.length === 0) throw new AppError('sem_permissao', 'Você não tem permissão para isso.')
  }

  async lerVideoDoTopo(): Promise<VideoDoTopoGravado> {
    const supabase = await criarClienteServidor()
    const { data, error } = await supabase
      .from('afiliacao_pagina')
      .select('video_url, video_texto, topo_exibe')
      .eq('id', 1)
      .maybeSingle<LinhaDoVideo>()
    if (error) throw traduzir(error)
    return videoDaLinha(data)
  }

  async gravarVideoDoTopo(video: VideoDoTopoGravado): Promise<void> {
    const supabase = await criarClienteServidor()
    const { data, error } = await supabase
      .from('afiliacao_pagina')
      .update({
        video_url: video.url,
        video_texto: video.texto,
        topo_exibe: video.exibe,
        atualizado_em: new Date().toISOString(),
      })
      .eq('id', 1)
      .select('id')
    if (error) throw traduzir(error)
    if (data.length === 0) throw new AppError('sem_permissao', 'Você não tem permissão para isso.')
  }
}

type LinhaDoVideo = { video_url: string | null; video_texto: string | null; topo_exibe: string }

function videoDaLinha(linha: LinhaDoVideo | null): VideoDoTopoGravado {
  return {
    url: linha?.video_url ?? null,
    texto: linha?.video_texto ?? null,
    exibe: linha?.topo_exibe === 'foto' ? 'foto' : 'video',
  }
}
