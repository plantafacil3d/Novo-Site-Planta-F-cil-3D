import { Foto } from '@/components/shared/Foto'
import { Icon } from '@/components/ui/Icon'

import { CabecalhoDeSecao, Faixa } from './CabecalhoDeSecao'
import { etapas, fotos } from './conteudo'
import { Revelar } from './Revelar'

/** "Como eu trabalho": foto trabalhando à esquerda e as quatro etapas em grade 2×2. */
export function ComoEuTrabalho() {
  return (
    <Faixa id="processo" className="border-y border-(--pf-line) bg-(--pf-surface)">
      <CabecalhoDeSecao
        rotulo="How I work"
        titulo="From concept to job site, in four steps."
        lateral={
          <p className="max-w-108 text-(color:--pf-muted)">
            My edge is mastering both ends: the technical drawings that go to the job site and the
            image that sells the project.
          </p>
        }
      />
      <div className="grid gap-5.5 lg:grid-cols-[0.78fr_1.22fr]">
        <Revelar
          as="figure"
          className="group pf-sombra-foto relative min-h-95 overflow-hidden rounded-2xl lg:min-h-105"
        >
          <Foto
            src={fotos.trabalhando}
            alt="Herkullys working on a laptop in the office"
            fill
            sizes="(min-width: 1024px) 460px, 100vw"
            className="object-cover object-[50%_30%] transition-transform duration-1000 group-hover:scale-104"
          />
        </Revelar>
        <ol className="grid gap-4.5 sm:grid-cols-2">
          {etapas.map((etapa, indice) => (
            <Revelar
              key={etapa.numero}
              as="li"
              atraso={indice}
              className="relative rounded-2xl border border-(--pf-line) bg-(--pf-bg) px-5.5 py-6.5 shadow-sm transition duration-350 hover:-translate-y-1.5 hover:border-(--pf-green)/50"
            >
              <span className="absolute top-5.5 right-5.5 text-xs font-medium text-(color:--pf-muted) tabular-nums">
                {etapa.numero}
              </span>
              <span className="mb-5.5 grid size-12 place-items-center rounded-md bg-(--pf-green-soft) text-(color:--pf-green-text)">
                <Icon name={etapa.icone} className="size-6" />
              </span>
              <h3 className="mb-2 text-xl font-semibold text-(color:--pf-head)">{etapa.titulo}</h3>
              <p className="text-sm text-(color:--pf-muted)">{etapa.texto}</p>
              <p className="mt-4 text-xs font-medium text-(color:--pf-green-text)">
                {etapa.ferramenta}
              </p>
            </Revelar>
          ))}
        </ol>
      </div>
    </Faixa>
  )
}
