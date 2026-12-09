'use client'

import { useState } from 'react'

import { Foto } from '@/components/shared/Foto'
import { Lightbox } from '@/components/shared/Lightbox'
import { IconButton } from '@/components/ui/IconButton'

type FotoDaGaleria = { src: string; alt: string }

type GaleriaDeFotosProps = {
  fotos: FotoDaGaleria[]
  /** Nome acessível da galeria e do visualizador em tela cheia. */
  label: string
}

// Quantas fotos pequenas aparecem ao lado da grande (as próximas da fila).
const PEQUENAS = 4

/**
 * Galeria de fotos em pé (3:4), no formato delas, sem recorte para o quadrado: uma foto grande com
 * setas e tela cheia e, ao lado, as quatro seguintes em tamanho pequeno (2×2 no computador, uma
 * linha embaixo no celular). Clicar numa pequena leva ela para o destaque.
 * Diferente do `MediaGallery` (fotos 4:3 com miniaturas embaixo), por isso fica no portfólio.
 */
export function GaleriaDeFotos({ fotos, label }: GaleriaDeFotosProps) {
  const [atual, setAtual] = useState(0)
  const [telaCheia, setTelaCheia] = useState<number | null>(null)

  const total = fotos.length
  const destaque = fotos[atual]
  if (!destaque) return null

  const pequenas = Array.from({ length: Math.min(PEQUENAS, total - 1) }, (_, passo) => {
    const indice = (atual + passo + 1) % total
    return { indice, foto: fotos[indice]! }
  })

  return (
    <div role="group" aria-label={label} className="grid gap-3 md:grid-cols-2 md:gap-4">
      <div className="pf-sombra-foto relative aspect-3/4 overflow-hidden rounded-2xl bg-(--pf-sheet-bg)">
        <Foto
          key={destaque.src}
          src={destaque.src}
          alt={destaque.alt}
          fill
          sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
        <IconButton
          icon="maximize"
          label="View full screen"
          onClick={() => setTelaCheia(atual)}
          className="absolute top-3 left-3"
        />
        {total > 1 && (
          <>
            <IconButton
              icon="chevron-left"
              label="Previous photo"
              onClick={() => setAtual((atual - 1 + total) % total)}
              className="absolute top-1/2 left-3 -translate-y-1/2"
            />
            <IconButton
              icon="chevron-right"
              label="Next photo"
              onClick={() => setAtual((atual + 1) % total)}
              className="absolute top-1/2 right-3 -translate-y-1/2"
            />
            <span className="absolute right-3 bottom-3 rounded-full bg-inverse/70 px-3 py-1 text-sm font-medium text-fg-inverse tabular-nums">
              {atual + 1} / {total}
            </span>
          </>
        )}
      </div>

      {pequenas.length > 0 && (
        <ul className="grid grid-cols-4 gap-3 md:grid-cols-2 md:gap-4">
          {pequenas.map(({ indice, foto }) => (
            <li key={foto.src}>
              <button
                type="button"
                aria-label={`View photo ${indice + 1} of ${total}`}
                onClick={() => setAtual(indice)}
                className="group relative block aspect-3/4 w-full overflow-hidden rounded-lg border-2 border-transparent bg-(--pf-sheet-bg) transition-colors duration-150 hover:border-(--pf-green) md:rounded-2xl"
              >
                <Foto
                  src={foto.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 270px, (min-width: 768px) 25vw, 25vw"
                  className="object-cover transition-transform duration-350 group-hover:scale-105"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Lightbox
        images={fotos}
        index={telaCheia}
        onIndexChange={setTelaCheia}
        onClose={() => {
          if (telaCheia !== null) setAtual(telaCheia)
          setTelaCheia(null)
        }}
        label={label}
        textos={{ anterior: 'Previous photo', proxima: 'Next photo', de: 'of', fechar: 'Close' }}
      />
    </div>
  )
}
