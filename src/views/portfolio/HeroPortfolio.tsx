import { Foto } from '@/components/shared/Foto'
import { miniaturaDoYoutube } from '@/components/shared/videoEmbed'
import { Button } from '@/components/ui/Button'

import { curriculo, fotos, tagsDoTopo, videoDoTopo } from './conteudo'
import { Revelar } from './Revelar'
import { VideoDeFundo } from './VideoDeFundo'

/** Topo do portfólio: tour do P18 ao fundo, nome, frase principal, etiquetas e os dois botões. */
export function HeroPortfolio() {
  return (
    <section className="relative flex h-[calc(100svh-4rem)] min-h-155 items-end overflow-hidden">
      <div className="absolute inset-0 overflow-hidden bg-inverse-strong">
        <Foto
          src={miniaturaDoYoutube(videoDoTopo.codigo, 'grande')}
          alt="Unreal Engine 5 render of project P18"
          fill
          priority
          sizes="100vw"
          className="pf-hero-foto object-cover"
        />
        <VideoDeFundo
          codigo={videoDoTopo.codigo}
          inicio={videoDoTopo.inicio}
          titulo="Unreal Engine 5 tour of project P18"
        />
      </div>
      <div aria-hidden="true" className="pf-hero-veu absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-content px-4 pb-[7vh]">
        <Revelar className="mb-5 hidden items-center gap-3 rounded-full border border-fg-inverse/20 bg-inverse-strong/35 py-1.5 pr-4 pl-1.5 backdrop-blur-md sm:inline-flex">
          <Foto
            src={fotos.avatar}
            alt="Herkullys de Sousa Silva"
            width={46}
            height={46}
            className="size-11.5 rounded-full border-2 border-(--pf-green) object-cover"
          />
          <div>
            <p className="font-heading text-sm leading-tight font-bold text-fg-inverse">
              Herkullys de Sousa Silva
            </p>
            <p className="flex items-center gap-2 text-xs text-(color:--pf-hero-fg)">
              <span
                aria-hidden="true"
                className="pf-pulso size-1.75 rounded-full bg-(--pf-green)"
              />
              Architect and Urban Planner · real-time tour in the background
            </p>
          </div>
        </Revelar>

        <Revelar atraso={1}>
          <h1 className="max-w-[13ch] text-[clamp(40px,5.6vw,80px)] leading-[1.05] font-bold tracking-tight text-fg-inverse">
            Architecture you <em className="text-(color:--pf-green) not-italic">walk through</em>{' '}
            before it&apos;s built.
          </h1>
        </Revelar>

        <Revelar atraso={2}>
          <p className="mt-5 max-w-140 text-[clamp(16px,1.4vw,19px)] text-(color:--pf-hero-fg)">
            I&apos;m <strong className="text-fg-inverse">Herkullys de Sousa Silva</strong>, an
            architect and urban planner. I develop complete residential projects, from the first
            sketch to construction documents, and present each one in photorealistic visualization.
          </p>
        </Revelar>

        <Revelar atraso={3} as="div" className="mt-5 flex flex-wrap gap-2">
          {tagsDoTopo.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-fg-inverse/20 bg-fg-inverse/5 px-3 py-1.5 text-xs font-medium text-(color:--pf-hero-tag) backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </Revelar>

        <Revelar atraso={4} className="mt-8 flex flex-wrap gap-3">
          <Button href="#projetos" variant="accent" size="lg" iconRight="arrow-right">
            View projects
          </Button>
          <Button
            href={curriculo}
            target="_blank"
            avisoNovaAba="(opens in a new tab)"
            variant="secondary-inverse"
            size="lg"
            iconLeft="download"
          >
            Download résumé
          </Button>
        </Revelar>
      </div>

      <p
        aria-hidden="true"
        className="pf-role absolute right-[4vw] bottom-[9vh] z-10 hidden items-center gap-3 text-[11px] font-medium tracking-[0.3em] text-(color:--pf-hero-fg) uppercase [writing-mode:vertical-rl] md:flex"
      >
        Scroll
      </p>
    </section>
  )
}
