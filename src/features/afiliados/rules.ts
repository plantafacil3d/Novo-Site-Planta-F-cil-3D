import { codigoDoYoutube } from '@/components/shared/videoEmbed'
import type { VideoDoTopoGravado } from '@/features/afiliados-cadastro'

import type { FotoDoTopo, MidiaDoTopo } from './types'

/**
 * Foto do topo quando o painel não tem nenhuma escolhida: a casa térrea 12×25 do layout aprovado
 * (2026-11-26). Usada pela página e mostrada no painel como "Foto padrão".
 */
export const FOTO_PADRAO_DO_TOPO: FotoDoTopo = {
  src: '/fotos/projetos-publico/ffc50687-15ba-4270-9f6d-820999f35cb9/principal/casa-terrea-12x25-3-quartos-b98ea8.webp',
  alt: 'Fachada de casa térrea moderna',
}

/** Foto do topo a partir da URL escolhida no painel (ou a padrão, quando não há). */
export function fotoDoTopo(url: string | null): FotoDoTopo {
  return url ? { src: url, alt: 'Foto do programa de afiliados' } : FOTO_PADRAO_DO_TOPO
}

/**
 * O topo mostra o vídeo quando há um link válido do YouTube e o painel não escolheu "Foto";
 * nos outros casos, a foto (a escolhida ou a padrão).
 */
export function midiaDoTopo(foto: FotoDoTopo, video: VideoDoTopoGravado): MidiaDoTopo {
  const codigo = video.url ? codigoDoYoutube(video.url) : null
  if (video.exibe === 'video' && codigo) {
    return { tipo: 'video', video: { codigo, texto: video.texto } }
  }
  return { tipo: 'foto', foto }
}
