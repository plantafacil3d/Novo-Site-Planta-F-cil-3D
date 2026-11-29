'use client'

import { useState } from 'react'

import { cn } from '../ui/cn'
import { Icon } from '../ui/Icon'
import { Foto } from './Foto'
import { miniaturaDoYoutube } from './videoEmbed'
import { VisualizadorDeVideo } from './VisualizadorDeVideo'

type VideoComMiniaturaProps = {
  /** Código de 11 letras do vídeo do YouTube. */
  codigo: string
  /** Nome acessível do botão e do player (ex.: "Vídeo do programa de afiliados"). */
  titulo: string
  /** Tamanhos da miniatura para o `Foto` (`sizes`). */
  sizes: string
  /** Carrega a miniatura primeiro (vídeo no topo da página). */
  priority?: boolean
  className?: string
}

/**
 * Vídeo do YouTube "leve": só a miniatura com um botão de play, sem a tela do YouTube (título,
 * canal, logo). Ao clicar, o vídeo abre grande no `VisualizadorDeVideo` (fundo escurecido e
 * desfocado, com som, no modo limpo). Nada do YouTube carrega antes do clique.
 */
export function VideoComMiniatura({
  codigo,
  titulo,
  sizes,
  priority,
  className,
}: VideoComMiniaturaProps) {
  const [aberto, setAberto] = useState(false)
  // Nem todo vídeo tem a miniatura grande; se ela falhar, usa a que sempre existe.
  const [miniatura, setMiniatura] = useState(() => miniaturaDoYoutube(codigo, 'grande'))

  return (
    <>
      <button
        type="button"
        onClick={() => setAberto(true)}
        aria-label={`Assistir: ${titulo}`}
        className={cn(
          'group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-lg bg-inverse-strong',
          className,
        )}
      >
        <Foto
          src={miniatura}
          alt=""
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-250 ease-standard group-hover:scale-105"
          onError={() => setMiniatura(miniaturaDoYoutube(codigo, 'reserva'))}
        />
        {/* Play no canto de baixo, pequeno: a miniatura pode ter texto ou arte no meio e não deve
          ficar coberta. */}
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-3 flex min-h-11 items-center gap-2 rounded-full bg-surface py-1.5 pr-4 pl-1.5 text-sm font-semibold text-fg shadow-lg transition-transform duration-150 ease-standard group-hover:scale-105"
        >
          <span className="grid size-8 place-items-center rounded-full bg-primary text-fg-inverse">
            <Icon name="play" className="ml-0.5 size-4 fill-current" />
          </span>
          Assistir vídeo
        </span>
      </button>

      <VisualizadorDeVideo
        src={`https://youtu.be/${codigo}`}
        open={aberto}
        onClose={() => setAberto(false)}
        label={titulo}
      />
    </>
  )
}
