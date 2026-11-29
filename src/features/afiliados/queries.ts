import 'server-only'

import { unstable_cache } from 'next/cache'

import { exigirAdmin } from '@/features/admin'
import { TAG_AFILIADOS } from '@/features/afiliados-cadastro'
import { afiliadoRepository } from '@/repositories/afiliados'
import { afiliadoAdminRepository } from '@/repositories/afiliados-admin'

import { fotoDoTopo, midiaDoTopo } from './rules'

// Loaders para Server Components: a página de afiliados é renderizada no servidor (SEO).

// Rede de segurança: se alguém mexer no banco direto (fora do painel), a página se atualiza sozinha.
// Salvar no painel renova na hora (`revalidateTag(TAG_AFILIADOS)`).
const SEGUNDOS_DE_CACHE = 600

const listarIdiomasEmCache = unstable_cache(
  () => afiliadoRepository.listarIdiomas(),
  ['afiliados-idiomas'],
  { tags: [TAG_AFILIADOS], revalidate: SEGUNDOS_DE_CACHE },
)

const lerFotoEmCache = unstable_cache(
  () => afiliadoRepository.lerUrlDaFotoDoTopo(),
  ['afiliados-foto-do-topo'],
  { tags: [TAG_AFILIADOS], revalidate: SEGUNDOS_DE_CACHE },
)

/** Idiomas com seus links de afiliação, na ordem do painel. Lista vazia = a seção some. */
export function listarIdiomasDeAfiliacao() {
  return listarIdiomasEmCache()
}

const lerVideoEmCache = unstable_cache(
  () => afiliadoRepository.lerVideoDoTopo(),
  ['afiliados-video-do-topo'],
  { tags: [TAG_AFILIADOS], revalidate: SEGUNDOS_DE_CACHE },
)

/** Foto do topo da página: a escolhida no painel ou a padrão. */
export async function lerFotoDoTopo() {
  return fotoDoTopo(await lerFotoEmCache())
}

/** O que o topo mostra ao lado do título: o vídeo do YouTube ou a foto. */
export async function lerMidiaDoTopo() {
  const [foto, video] = await Promise.all([lerFotoDoTopo(), lerVideoEmCache()])
  return midiaDoTopo(foto, video)
}

// ── Painel ───────────────────────────────────────────────────────────────────────────────────────

/** Lista de idiomas do menu Afiliados. Confere o administrador aqui (skill `seguranca` §5). */
export async function listarIdiomasAdmin() {
  await exigirAdmin()
  return afiliadoAdminRepository.listarIdiomas()
}

/** Idioma para a página de edição. `null` se não existe. */
export async function buscarIdiomaParaEditar(id: string) {
  await exigirAdmin()
  return afiliadoAdminRepository.buscarParaEditar(id)
}

/** Foto do topo escolhida no painel (`null` = usando a padrão). */
export async function lerFotoDoTopoAdmin() {
  await exigirAdmin()
  return afiliadoAdminRepository.lerFotoDoTopo()
}

/** Vídeo do topo como está gravado (link, texto e o que exibir). */
export async function lerVideoDoTopoAdmin() {
  await exigirAdmin()
  return afiliadoAdminRepository.lerVideoDoTopo()
}
