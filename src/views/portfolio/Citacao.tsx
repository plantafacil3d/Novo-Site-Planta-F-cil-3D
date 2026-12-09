import { Foto } from '@/components/shared/Foto'

import { Faixa, Rotulo } from './CabecalhoDeSecao'
import { fotos } from './conteudo'
import { Revelar } from './Revelar'

/** "Em uma frase": cartão branco com foto e a frase do Herkullys. */
export function Citacao() {
  return (
    <Faixa semTopo>
      <Revelar className="pf-sombra-citacao grid items-center gap-5 rounded-[28px] border border-(--pf-line) bg-(--pf-surface) p-7 md:grid-cols-[340px_1fr] md:gap-15">
        <div className="relative aspect-4/5 w-full max-w-80 overflow-hidden rounded-[20px] md:max-w-none">
          <Foto
            src={fotos.citacao}
            alt="Portrait of Herkullys de Sousa Silva in a navy shirt over a white T-shirt"
            fill
            sizes="(min-width: 768px) 340px, 320px"
            className="object-cover object-[50%_20%]"
          />
        </div>
        <figure>
          <Rotulo>In one sentence</Rotulo>
          <blockquote className="my-4 mb-5 font-heading text-[clamp(28px,3.2vw,46px)] leading-[1.15] font-bold tracking-tight text-(color:--pf-head)">
            <p>“Architecture is my field. Technology is how I take it further.”</p>
          </blockquote>
          <figcaption className="text-sm text-(color:--pf-muted)">
            Herkullys de Sousa Silva · Architect and Urban Planner
          </figcaption>
        </figure>
      </Revelar>
    </Faixa>
  )
}
