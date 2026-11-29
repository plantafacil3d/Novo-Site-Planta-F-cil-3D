import type { EnvioAutorizado } from '@/types/envio'

/** Linha da lista de idiomas do painel. */
export type LinhaIdiomaAdmin = {
  id: string
  nome: string
  links: number
}

/** Link como fica gravado. */
export type LinkGravado = { id: string; titulo: string; url: string }

/** Idioma completo, para a página de edição. */
export type IdiomaParaEditar = {
  id: string
  nome: string
  links: LinkGravado[]
}

/** Link que o formulário envia: `id` nulo = link novo. */
export type LinkGravavel = { id: string | null; titulo: string; url: string }

/** O que o repository grava de um idioma (já validado). */
export type IdiomaGravavel = {
  nome: string
  links: LinkGravavel[]
}

/** Foto do topo da página de afiliados no painel. `null` = usando a foto padrão. */
export type FotoDoTopoAdmin = { caminho: string; url: string } | null

/** O que aparece no topo da página: o vídeo (quando há link) ou sempre a foto. */
export type TopoExibe = 'video' | 'foto'

/** Vídeo do topo como fica gravado. Sem link = a página mostra a foto. */
export type VideoDoTopoGravado = {
  /** Link do YouTube, como foi colado no painel. */
  url: string | null
  /** Texto curto de incentivo, abaixo do vídeo. */
  texto: string | null
  exibe: TopoExibe
}

export type FotoAutorizada = { envio: EnvioAutorizado; caminho: string }

/** Resposta das ações do painel: sempre uma mensagem; os dados extras só quando deu certo. */
export type ResultadoAfiliacao<T extends object = object> =
  ({ ok: true; mensagem: string } & T) | { ok: false; mensagem: string }
