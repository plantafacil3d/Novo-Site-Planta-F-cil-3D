import 'server-only'

import type { IdiomaDeAfiliacao } from '@/features/afiliados'
import { LIMITES_AFILIACAO, type VideoDoTopoGravado } from '@/features/afiliados-cadastro'
import { criarClientePublico } from '@/lib/supabase/publico'
import { fileStorage } from '@/services/storage'
import { AppError } from '@/types/erro'

import type { AfiliadoRepository } from './AfiliadoRepository'

type Linha = {
  id: string
  nome: string
  afiliacao_links: { id: string; titulo: string; url: string }[]
}

/**
 * Adapter público: usa o client sem sessão (papel `anon`), que as policies só deixam LER. Os tetos
 * de idiomas e de links por idioma valem aqui, no banco, e não só no painel (skill `seguranca` §8.1).
 */
export class SupabaseAfiliadoRepository implements AfiliadoRepository {
  async listarIdiomas(): Promise<IdiomaDeAfiliacao[]> {
    const supabase = criarClientePublico()
    const { data, error } = await supabase
      .from('afiliacao_idiomas')
      .select('id, nome, afiliacao_links (id, titulo, url)')
      .order('ordem', { ascending: true })
      .order('criado_em', { ascending: true })
      .order('ordem', { referencedTable: 'afiliacao_links', ascending: true })
      .limit(LIMITES_AFILIACAO.idiomasMax)
      .limit(LIMITES_AFILIACAO.linksPorIdiomaMax, { referencedTable: 'afiliacao_links' })
      .overrideTypes<Linha[], { merge: false }>()
    if (error) throw new AppError('falha_inesperada', 'Não foi possível carregar os links.')

    return data
      .filter((linha) => linha.afiliacao_links.length > 0)
      .map((linha) => ({ id: linha.id, nome: linha.nome, links: linha.afiliacao_links }))
  }

  async lerUrlDaFotoDoTopo(): Promise<string | null> {
    const supabase = criarClientePublico()
    const { data, error } = await supabase
      .from('afiliacao_pagina')
      .select('foto_caminho')
      .eq('id', 1)
      .maybeSingle<{ foto_caminho: string | null }>()
    if (error) throw new AppError('falha_inesperada', 'Não foi possível carregar a foto.')
    if (!data?.foto_caminho) return null
    return fileStorage.urlPublica({ acesso: 'publico', caminho: data.foto_caminho })
  }

  async lerVideoDoTopo(): Promise<VideoDoTopoGravado> {
    const supabase = criarClientePublico()
    const { data, error } = await supabase
      .from('afiliacao_pagina')
      .select('video_url, video_texto, topo_exibe')
      .eq('id', 1)
      .maybeSingle<{ video_url: string | null; video_texto: string | null; topo_exibe: string }>()
    if (error) throw new AppError('falha_inesperada', 'Não foi possível carregar o vídeo.')
    return {
      url: data?.video_url ?? null,
      texto: data?.video_texto ?? null,
      exibe: data?.topo_exibe === 'foto' ? 'foto' : 'video',
    }
  }
}
