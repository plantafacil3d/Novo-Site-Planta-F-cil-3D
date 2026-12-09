'use client'

import { useRef } from 'react'

import { MiniaturaDoYoutube } from './MiniaturaDoYoutube'
import { usePertoDaTela } from './usePertoDaTela'
import { VideoDeFundo } from './VideoDeFundo'

type VideoEmLoopProps = { codigo: string; titulo: string }

/**
 * Vídeo do YouTube tocando mudo e em loop dentro de uma moldura no formato do vídeo (1370×1080). A
 * miniatura aparece primeiro; o vídeo só carrega quando a moldura chega perto da tela, para não
 * pesar a página. Com "reduzir movimento" ligado, o `VideoDeFundo` não toca e fica só a miniatura.
 */
export function VideoEmLoop({ codigo, titulo }: VideoEmLoopProps) {
  const moldura = useRef<HTMLDivElement>(null)
  const perto = usePertoDaTela(moldura)

  return (
    <div
      ref={moldura}
      className="relative aspect-[1370/1080] w-full overflow-hidden bg-(--pf-sheet-bg)"
    >
      <MiniaturaDoYoutube
        codigo={codigo}
        alt={titulo}
        sizes="(min-width: 1024px) 640px, (min-width: 768px) 448px, 100vw"
        className="object-cover"
      />
      {perto && <VideoDeFundo codigo={codigo} titulo={titulo} className="pf-video-em-loop" />}
    </div>
  )
}
