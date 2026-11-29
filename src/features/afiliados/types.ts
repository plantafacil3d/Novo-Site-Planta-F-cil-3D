/** Um link de afiliação: o produto que o afiliado vai divulgar e para onde "Afiliar-me" leva. */
export type LinkDeAfiliacao = {
  id: string
  titulo: string
  url: string
}

/**
 * Grupo de links de um idioma do MATERIAL (versão em português, em inglês...). Não é o idioma da
 * página: a página é em português e o tradutor do site cuida do resto.
 */
export type IdiomaDeAfiliacao = {
  id: string
  /** Nome que aparece no botão de filtro (ex.: "Português", "English"). */
  nome: string
  links: LinkDeAfiliacao[]
}

/** Foto do topo da página de afiliados. */
export type FotoDoTopo = { src: string; alt: string }

/** Vídeo do topo pronto para a página: código do YouTube e o texto de incentivo (opcional). */
export type VideoDoTopo = { codigo: string; texto: string | null }

/** O que o topo da página mostra ao lado do título. */
export type MidiaDoTopo = { tipo: 'foto'; foto: FotoDoTopo } | { tipo: 'video'; video: VideoDoTopo }
