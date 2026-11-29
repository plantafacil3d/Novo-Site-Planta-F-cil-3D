// Regras do cadastro de afiliados (painel). Puras: sem React e sem infraestrutura.

/** Etiqueta do cache da página `/afiliados`: salvar no painel renova a página. */
export const TAG_AFILIADOS = 'pagina-afiliados'

export const LIMITES_AFILIACAO = {
  idiomaNomeMax: 40,
  idiomasMax: 20,
  tituloMax: 150,
  linkMax: 2000,
  linksPorIdiomaMax: 100,
  fotoBytesMax: 2 * 1024 * 1024,
  /** A foto do topo aparece grande no computador: mesma redução das fotos de projeto. */
  fotoLadoMax: 1920,
  fotoQualidade: 0.85,
  videoLinkMax: 300,
  videoTextoMax: 160,
} as const

/** Caminho da foto do topo no armazenamento. O nome é gerado pelo servidor, nunca pelo navegador. */
export function caminhoDaFoto(id: string, extensao: string): string {
  return `afiliados/${id}.${extensao}`
}

const CAMINHO_DA_FOTO = /^afiliados\/[0-9a-f-]{36}\.(webp|jpg|png)$/

/** O caminho tem a forma que o próprio servidor gera? (Confere o que volta do navegador.) */
export function ehCaminhoDeFoto(caminho: string): boolean {
  return CAMINHO_DA_FOTO.test(caminho)
}

/** Espaços repetidos viram um só; `<` e `>` não são aceitos em nenhum texto. */
export function limparTexto(texto: string): string {
  return texto.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim()
}

/** "1 link" / "3 links". */
export function contarLinks(total: number): string {
  return total === 1 ? '1 link' : `${total} links`
}

/** Move o item da posição `de` para `para`, sem mudar a lista original. */
export function moverItem<T>(lista: readonly T[], de: number, para: number): T[] {
  if (para < 0 || para >= lista.length || de === para) return [...lista]
  const copia = [...lista]
  const [item] = copia.splice(de, 1)
  if (item !== undefined) copia.splice(para, 0, item)
  return copia
}

export type TituloELink = { titulo: string; url: string }

const LINK_NO_TEXTO = /https?:\/\/[^\s<>"']+/g
/** Traços, dois-pontos, barras e marcadores nas pontas do título ("Casa 12×25 – https://..."). */
const SEPARADORES_NAS_PONTAS = /^[\s\-–—:|•·,;>]+|[\s\-–—:|•·,;]+$/g

const limparTitulo = (texto: string) => limparTexto(texto.replace(SEPARADORES_NAS_PONTAS, ''))

/** Pontuação colada no fim do link não faz parte dele ("...abc." ou "...abc,"). */
const limparLink = (link: string) => link.replace(/[.,;:!?)\]]+$/, '')

/**
 * Separa o texto colado em pares título + link. Cada link encontrado vira um par; o título é o
 * texto antes dele na mesma linha ou, se não houver, a última linha sem link acima dele.
 *
 * "Casa Térrea 12×25 - https://go.hotmart.com/abc" → [{ titulo: "Casa Térrea 12×25", url: "https://go.hotmart.com/abc" }]
 * "Casa Térrea 12×25\nhttps://go.hotmart.com/abc"  → o mesmo
 * Texto sem link → [] (a tela cola normalmente).
 */
export function separarTitulosELinks(texto: string): TituloELink[] {
  const pares: TituloELink[] = []
  let tituloPendente = ''

  for (const linha of texto.split(/\r?\n/)) {
    const links = [...linha.matchAll(LINK_NO_TEXTO)]
    if (links.length === 0) {
      const titulo = limparTitulo(linha)
      if (titulo) tituloPendente = titulo
      continue
    }

    let inicio = 0
    for (const encontrado of links) {
      const posicao = encontrado.index ?? 0
      const antes = limparTitulo(linha.slice(inicio, posicao))
      pares.push({ titulo: antes || tituloPendente, url: limparLink(encontrado[0]) })
      tituloPendente = ''
      inicio = posicao + encontrado[0].length
    }
    // Texto depois do último link (ex.: "https://... Casa Térrea") serve de título se faltou.
    const depois = limparTitulo(linha.slice(inicio))
    const ultimo = pares.at(-1)
    if (depois && ultimo && !ultimo.titulo) ultimo.titulo = depois
  }

  return pares.map((par) => ({
    titulo: par.titulo.slice(0, LIMITES_AFILIACAO.tituloMax),
    url: par.url,
  }))
}
