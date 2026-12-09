import { Foto } from '@/components/shared/Foto'
import { cn } from '@/components/ui/cn'

import { CabecalhoDeSecao, Faixa } from './CabecalhoDeSecao'
import { entregas, fotosDaCasa, pranchas, videoDasPranchas } from './conteudo'
import { GaleriaDeFotos } from './GaleriaDeFotos'
import { Revelar } from './Revelar'
import { VideoEmLoop } from './VideoEmLoop'

/**
 * "Detalhamento técnico": fundo azul de papel milimetrado, três pranchas, a galeria de fotos da
 * casa, o vídeo rolando pelas pranchas e o que é entregue.
 */
export function DetalhamentoTecnico() {
  return (
    <Faixa
      id="detalhamento"
      className="pf-quadriculado relative overflow-hidden border-y border-(--pf-tech-line) bg-(--pf-tech-bg)"
    >
      <CabecalhoDeSecao
        rotulo="Technical detailing"
        titulo="Not just renders. Projects ready to build."
        rotuloClassName="text-(color:--pf-tech-blue)"
        lateral={
          <p className="max-w-108 text-(color:--pf-tech-muted)">
            Every project comes with construction documents: dimensioned floor plans, sections,
            elevations and construction details ready for the job site.
          </p>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[30fr_29fr] lg:grid-rows-[auto_auto]">
        {pranchas.map((prancha, indice) => (
          <Revelar
            key={prancha.codigo}
            atraso={indice}
            as="figure"
            className={cn(
              'pf-sombra-prancha overflow-hidden rounded-2xl border border-(--pf-sheet-bg)/20 bg-(--pf-sheet-bg) transition duration-350 hover:-translate-y-1 hover:border-(--pf-sheet-hover)',
              indice === 0 && 'lg:row-span-2',
            )}
          >
            <Foto
              src={prancha.arquivo}
              alt={prancha.alt}
              width={prancha.largura}
              height={prancha.altura}
              unoptimized={prancha.arquivo.endsWith('.svg')}
              sizes="(min-width: 1024px) 600px, 100vw"
              className={cn('h-auto w-full', prancha.enquadramento)}
            />
            <figcaption className="flex items-center justify-between gap-3 border-t border-(--pf-sheet-line) px-4.5 py-3.5 text-[12.5px] font-medium text-(color:--pf-sheet-fg) tabular-nums">
              <b className="text-sm font-semibold text-fg-inverse">{prancha.titulo}</b>
              <span>{prancha.codigo}</span>
            </figcaption>
          </Revelar>
        ))}
      </div>

      <Revelar className="mt-5.5">
        <GaleriaDeFotos
          fotos={fotosDaCasa}
          label="Illustrative photos of the house in the front elevation"
        />
      </Revelar>

      <div className="mt-5.5 grid gap-5 md:grid-cols-[minmax(0,28rem)_1fr] md:items-center lg:grid-cols-[minmax(0,40rem)_1fr]">
        <Revelar
          as="figure"
          className="pf-sombra-prancha mx-auto w-full max-w-112 overflow-hidden rounded-2xl border border-(--pf-sheet-bg)/20 bg-(--pf-sheet-bg) lg:max-w-none"
        >
          <VideoEmLoop codigo={videoDasPranchas.codigo} titulo={videoDasPranchas.titulo} />
          <figcaption className="flex items-center justify-between gap-3 border-t border-(--pf-sheet-line) px-4.5 py-3.5 text-[12.5px] font-medium text-(color:--pf-sheet-fg)">
            <b className="text-sm font-semibold text-fg-inverse">{videoDasPranchas.titulo}</b>
            <span>{videoDasPranchas.detalhes}</span>
          </figcaption>
        </Revelar>

        <ul className="grid grid-cols-2 gap-3.5 lg:grid-cols-1">
          {entregas.map((entrega, indice) => (
            <Revelar
              key={entrega.titulo}
              as="li"
              atraso={indice}
              className="rounded-lg border border-(--pf-tech-line) bg-(--pf-surface) p-4.5"
            >
              <b className="mb-1 block font-heading text-[15px] font-semibold text-(color:--pf-head)">
                {entrega.titulo}
              </b>
              <span className="text-sm text-(color:--pf-muted)">{entrega.texto}</span>
            </Revelar>
          ))}
        </ul>
      </div>
    </Faixa>
  )
}
