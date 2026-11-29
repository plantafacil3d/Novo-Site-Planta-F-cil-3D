// eslint-disable-next-line no-restricted-imports -- único lugar que usa o next/image direto (ver abaixo).
import Image, { type ImageProps } from 'next/image'

import { enderecoDaFotoOriginal } from './fotoOriginal'

/**
 * `next/image` do site. Use SEMPRE este no lugar do `next/image`.
 *
 * Foto do Storage (URL pública do Supabase) passa a ser lida pelo endereço do nosso site
 * (`/fotos/...`), que busca a original no Supabase UMA vez e guarda a cópia. Sem isso, o otimizador
 * do Next buscava a original no Supabase a cada tamanho novo (celular, computador, card...), e a
 * mesma foto saía várias vezes por dia, gastando a franquia de tráfego. Tamanhos, qualidade e visual
 * não mudam. Import estático, `blob:` e outros sites passam como vieram.
 */
export function Foto({ src, alt, ...props }: ImageProps) {
  return (
    <Image src={typeof src === 'string' ? enderecoDaFotoOriginal(src) : src} alt={alt} {...props} />
  )
}
