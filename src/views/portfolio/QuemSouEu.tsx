import { Foto } from '@/components/shared/Foto'

import { Faixa, Rotulo } from './CabecalhoDeSecao'
import { fatos, fotos } from './conteudo'
import { Revelar } from './Revelar'

/** "Quem sou eu": retrato com moldura tracejada à esquerda, texto e quatro fatos à direita. */
export function QuemSouEu() {
  return (
    <Faixa id="sobre">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-18">
        <Revelar className="group relative aspect-4/5 overflow-hidden rounded-3xl bg-(--pf-surface-3)">
          <Foto
            src={fotos.sobre}
            alt="Herkullys de Sousa Silva, architect and urban planner"
            fill
            sizes="(min-width: 1024px) 520px, 100vw"
            className="object-cover object-[50%_20%] transition-transform duration-1000 group-hover:scale-104"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3.5 rounded-2xl border border-dashed border-(--pf-green)/45"
          />
          <p className="absolute inset-x-4.5 bottom-4.5 rounded-lg border border-(--pf-line) bg-inverse-strong/70 px-4.5 py-4 text-sm text-(color:--pf-hero-fg) backdrop-blur-md">
            <strong className="block font-heading text-base font-bold text-fg-inverse">
              Herkullys de Sousa Silva
            </strong>
            Architect and Urban Planner · Founder of Planta Fácil 3D
          </p>
        </Revelar>

        <div>
          <Revelar>
            <Rotulo>About me</Rotulo>
          </Revelar>
          <Revelar atraso={1}>
            <h2 className="mt-4 mb-6 text-[clamp(32px,3.6vw,50px)] leading-[1.08] font-bold tracking-tight text-(color:--pf-head)">
              Architect and urban planner. Technology is my edge.
            </h2>
          </Revelar>
          <Revelar
            atraso={2}
            className="flex flex-col gap-4 text-lg text-(color:--pf-txt2) [&_strong]:font-semibold [&_strong]:text-(color:--pf-head)"
          >
            <p>
              I hold a{' '}
              <strong>Bachelor&apos;s degree in Architecture and Urbanism from UniFacema</strong>{' '}
              and I&apos;m the founder of <strong>Planta Fácil 3D</strong>, an architecture website
              that sells ready-to-build house plans.
            </p>
            <p>
              I design houses from the preliminary study to{' '}
              <strong>construction documents and technical detailing</strong>. I model in BIM with
              Archicad and exchange data via IFC with other disciplines. Then I turn the project
              into an experience: <strong>real-time renders and tours in Unreal Engine 5</strong>,
              the same technology used in film.
            </p>
          </Revelar>
          <Revelar atraso={3}>
            <p className="mt-4 text-lg text-(color:--pf-txt2) [&_strong]:font-semibold [&_strong]:text-(color:--pf-head)">
              I pick up new tools quickly: that&apos;s how I brought Unreal Engine into my projects.
              Today I also build <strong>AI-powered apps</strong> to speed up design and
              visualization.
            </p>
          </Revelar>
          <Revelar atraso={4}>
            <dl className="mt-8 grid grid-cols-2 gap-3.5">
              {fatos.map((fato) => (
                <div
                  key={fato.rotulo}
                  className="flex flex-col rounded-lg border border-(--pf-line) bg-(--pf-surface) p-4.5 shadow-sm"
                >
                  <dt className="text-xs tracking-[0.12em] text-(color:--pf-muted) uppercase">
                    {fato.rotulo}
                  </dt>
                  <dd className="mt-1 font-semibold text-(color:--pf-head)">{fato.valor}</dd>
                </div>
              ))}
            </dl>
          </Revelar>
        </div>
      </div>
    </Faixa>
  )
}
