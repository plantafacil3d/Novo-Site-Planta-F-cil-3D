import type { IdiomaDeAfiliacao } from '@/features/afiliados'
import type { VideoDoTopoGravado } from '@/features/afiliados-cadastro'

/** Leituras públicas da página de afiliados (sem sessão). */
export interface AfiliadoRepository {
  /** Idiomas com seus links, na ordem do painel. Idioma sem link não vem. */
  listarIdiomas(): Promise<IdiomaDeAfiliacao[]>
  /** URL da foto do topo escolhida no painel, ou `null` (o site usa a foto padrão). */
  lerUrlDaFotoDoTopo(): Promise<string | null>
  /** Vídeo do topo e o que o painel escolheu exibir. */
  lerVideoDoTopo(): Promise<VideoDoTopoGravado>
}
