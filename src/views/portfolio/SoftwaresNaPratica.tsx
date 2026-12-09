'use client'

import { useState, type CSSProperties } from 'react'

import { Foto } from '@/components/shared/Foto'
import { cn } from '@/components/ui/cn'
import { VisualizadorDeVideo } from '@/components/shared/VisualizadorDeVideo'

import { CabecalhoDeSecao, Faixa } from './CabecalhoDeSecao'
import { CaixaDeVideo } from './CaixaDeVideo'
import { softwares, videosDeSoftware, type VideoDeSoftware } from './conteudo'
import { Revelar } from './Revelar'

/**
 * "Na prática": um vídeo por software (Unreal, SketchUp, Archicad), logo depois de "Softwares que
 * eu domino". Cada cartão leva o ícone e a cor da marca; o vídeo abre em tela cheia. O cartão em
 * `destaque` (o Unreal, diferencial do Herkullys) já toca o vídeo mudo e leva o selo.
 */
export function SoftwaresNaPratica() {
  const [aberto, setAberto] = useState<VideoDeSoftware | null>(null)

  return (
    <Faixa semTopo>
      <CabecalhoDeSecao
        rotulo="In practice"
        titulo="What each software delivers."
        lateral={
          <p className="max-w-108 text-(color:--pf-muted)">
            Even people who don&apos;t know the tool understand the result in a few seconds. One of
            my videos for each.
          </p>
        }
      />
      {/* O Unreal (destaque) ocupa a linha toda, com o vídeo grande; os outros dois dividem a de
          baixo. */}
      <ul className="grid gap-5 md:grid-cols-2">
        {videosDeSoftware.map((video, indice) => {
          const software = softwares.find((item) => item.nome === video.software)
          return (
            <Revelar
              key={video.software}
              as="li"
              atraso={indice}
              style={
                software ? ({ '--pf-tool': `var(${software.cor})` } as CSSProperties) : undefined
              }
              className={cn(
                'group pf-software flex flex-col gap-4 rounded-[20px] border bg-(--pf-surface) p-4 shadow-sm transition duration-350 hover:-translate-y-1.5',
                video.destaque ? 'border-(--pf-green) md:col-span-2' : 'border-(--pf-line)',
              )}
            >
              <div className="flex items-center gap-3">
                {software && (
                  <span className="pf-palco relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl">
                    <span className="grid size-8 place-items-center rounded-lg bg-fg-inverse">
                      <Foto
                        src={software.icone}
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                        className="size-5.5"
                      />
                    </span>
                  </span>
                )}
                <h3
                  className={cn(
                    'font-semibold text-(color:--pf-head)',
                    video.destaque ? 'text-lg md:text-xl lg:text-2xl' : 'text-lg',
                  )}
                >
                  {video.software}
                </h3>
                {video.destaque && (
                  <span className="ml-auto shrink-0 rounded-full bg-(--pf-green) px-3 py-1 text-xs font-semibold whitespace-nowrap text-(color:--pf-on-green)">
                    My edge
                  </span>
                )}
              </div>
              <CaixaDeVideo
                video={video}
                sizes={
                  video.destaque
                    ? '(min-width: 1280px) 1180px, 100vw'
                    : '(min-width: 1280px) 580px, (min-width: 768px) 50vw, 100vw'
                }
                grande={video.destaque}
                previa={video.destaque}
                aoAbrir={() => setAberto(video)}
              />
              <p className="px-1 pb-1 text-sm text-(color:--pf-muted)">{video.texto}</p>
            </Revelar>
          )
        })}
      </ul>

      <VisualizadorDeVideo
        src={`https://youtu.be/${aberto?.codigo ?? ''}`}
        open={aberto !== null}
        onClose={() => setAberto(null)}
        labelFechar="Close"
        label={aberto ? `${aberto.software}: ${aberto.titulo}` : 'Video'}
      />
    </Faixa>
  )
}
