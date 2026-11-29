import { z } from 'zod'

import { codigoDoYoutube } from '@/components/shared/videoEmbed'

import { LIMITES_AFILIACAO, ehCaminhoDeFoto, limparTexto } from './rules'

// Tudo que vem do navegador é entrada não confiável (skill `seguranca` §8 e §9.1). As Server Actions
// conferem com estes schemas; o formulário usa os mesmos para mostrar o erro no campo.

const semSimbolos = (texto: string) => !/[<>]/.test(texto)

/** Nome do idioma do material (ex.: "Português"). */
export const schemaNomeDoIdioma = z
  .string()
  .transform(limparTexto)
  .pipe(
    z
      .string()
      .min(1, 'Digite o nome do idioma.')
      .max(
        LIMITES_AFILIACAO.idiomaNomeMax,
        `Use no máximo ${LIMITES_AFILIACAO.idiomaNomeMax} caracteres.`,
      ),
  )

const schemaTitulo = z
  .string()
  .transform(limparTexto)
  .pipe(
    z
      .string()
      .min(1, 'Digite o título.')
      .max(LIMITES_AFILIACAO.tituloMax, `Use no máximo ${LIMITES_AFILIACAO.tituloMax} caracteres.`)
      .refine(semSimbolos, 'Não use os símbolos < e >.'),
  )

/** Link http(s) de verdade (bloqueia `javascript:` e afins), até o limite de tamanho. */
const schemaUrl = z
  .string()
  .trim()
  .min(1, 'Cole o link.')
  .max(LIMITES_AFILIACAO.linkMax, 'Link longo demais.')
  .refine((texto) => {
    if (/\s/.test(texto)) return false
    try {
      const url = new URL(texto)
      return url.protocol === 'https:' || url.protocol === 'http:'
    } catch {
      return false
    }
  }, 'Use um link completo, começando com https://')

export const schemaLink = z.object({
  id: z.uuid().nullable(),
  titulo: schemaTitulo,
  url: schemaUrl,
})

/** Idioma com seus links, como o formulário envia para salvar. */
export const schemaSalvarIdioma = z.object({
  id: z.uuid().nullable(),
  nome: schemaNomeDoIdioma,
  links: z
    .array(schemaLink)
    .min(1, 'Adicione pelo menos um link.')
    .max(
      LIMITES_AFILIACAO.linksPorIdiomaMax,
      `Use no máximo ${LIMITES_AFILIACAO.linksPorIdiomaMax} links.`,
    ),
})

/** Ordem dos idiomas (botões da página), de cima para baixo. */
export const schemaOrdemDosIdiomas = z
  .array(z.uuid())
  .min(1)
  .max(LIMITES_AFILIACAO.idiomasMax)
  .refine((ids) => new Set(ids).size === ids.length)

/** Metadados da foto escolhida, antes do envio. */
export const schemaFoto = z.object({
  nomeArquivo: z.string().min(1).max(255),
  tamanho: z
    .number()
    .int()
    .positive()
    .max(LIMITES_AFILIACAO.fotoBytesMax, 'A foto passou de 2 MB.'),
  tipo: z.enum(['image/webp', 'image/jpeg', 'image/png'], 'Use uma foto JPG, PNG ou WEBP.'),
})

export const schemaCaminhoDaFoto = z.string().refine(ehCaminhoDeFoto, 'Foto inválida.')

/** Vídeo do topo: link do YouTube (vazio = sem vídeo), texto de incentivo opcional e o que exibir. */
export const schemaVideoDoTopo = z.object({
  url: z
    .string()
    .trim()
    .max(LIMITES_AFILIACAO.videoLinkMax, 'Link longo demais.')
    .refine(
      (link) => link === '' || codigoDoYoutube(link) !== null,
      'Cole o link de um vídeo do YouTube (ex.: https://youtu.be/...).',
    )
    .transform((link) => link || null),
  texto: z
    .string()
    .transform(limparTexto)
    .pipe(
      z
        .string()
        .max(
          LIMITES_AFILIACAO.videoTextoMax,
          `Use no máximo ${LIMITES_AFILIACAO.videoTextoMax} caracteres.`,
        ),
    )
    .transform((texto) => texto || null),
  exibe: z.enum(['video', 'foto'], 'Escolha o que aparece no topo.'),
})
