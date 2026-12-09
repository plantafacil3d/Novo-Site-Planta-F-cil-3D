import { cn } from '@/components/ui/cn'
import { Icon } from '@/components/ui/Icon'

import type { VideoEmDestaque } from './conteudo'
import { MiniaturaDoYoutube } from './MiniaturaDoYoutube'
import { PreviaDoVideo } from './PreviaDoVideo'

/**
 * Miniatura com título, detalhes e play verde; abre o vídeo em tela cheia (quem usa guarda qual
 * vídeo está aberto e mostra o `VisualizadorDeVideo`). Usada em "Em movimento" e "Na prática".
 * Com `previa`, o vídeo já toca mudo e em loop na própria caixa (destaque), sem título nem play por
 * cima, só o ícone de expandir; o clique abre com som.
 */
export function CaixaDeVideo({
  video,
  grande,
  previa,
  sizes,
  aoAbrir,
}: {
  video: VideoEmDestaque
  grande?: boolean
  previa?: boolean
  sizes: string
  aoAbrir: () => void
}) {
  return (
    <button
      type="button"
      onClick={aoAbrir}
      aria-label={`Watch: ${video.titulo}, ${video.detalhes}`}
      className="group pf-sombra-card relative block aspect-video w-full overflow-hidden rounded-2xl bg-inverse-strong text-left"
    >
      <MiniaturaDoYoutube
        codigo={video.codigo}
        alt=""
        sizes={sizes}
        className="object-cover opacity-90 transition duration-600 group-hover:scale-104 group-hover:opacity-100"
      />
      {previa && <PreviaDoVideo codigo={video.codigo} titulo={video.titulo} />}
      {/* Com a prévia, o vídeo já está tocando: fica limpo, sem título nem play por cima, só o
          ícone de expandir. */}
      {!previa && (
        <span className="pf-degrade-video absolute inset-0 flex flex-col justify-end p-5">
          <span className="font-heading text-[17px] font-semibold text-fg-inverse">
            {video.titulo}
          </span>
          <span className="text-sm text-(color:--pf-hero-fg)">{video.detalhes}</span>
        </span>
      )}
      {previa && (
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 grid size-11 place-items-center rounded-full bg-inverse-strong/60 text-fg-inverse backdrop-blur-sm transition-transform group-hover:scale-110"
        >
          <Icon name="maximize" className="size-5" />
        </span>
      )}
      {!previa && (
        <span
          aria-hidden="true"
          className={cn(
            'pf-halo absolute top-1/2 left-1/2 grid -translate-1/2 place-items-center rounded-full bg-(--pf-green) text-(color:--pf-on-green)',
            grande ? 'size-13 md:size-18.5' : 'size-13',
          )}
        >
          <Icon
            name="play"
            className={cn('ml-1 fill-current', grande ? 'size-4.5 md:size-6' : 'size-4.5')}
          />
        </span>
      )}
    </button>
  )
}
