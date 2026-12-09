import { cn } from '@/components/ui/cn'

import { CabecalhoDeSecao, Faixa } from './CabecalhoDeSecao'
import { fluxoBim } from './conteudo'
import { Revelar } from './Revelar'

/** "Fluxo BIM": três blocos ligados por setas (Archicad → IFC → Revit e outras). */
export function FluxoBim() {
  return (
    <Faixa>
      <CabecalhoDeSecao
        rotulo="BIM workflow"
        titulo="One model. Any team."
        lateral={
          <p className="max-w-108 text-(color:--pf-muted)">
            I work in OpenBIM: the model leaves Archicad as IFC and flows smoothly into teams using
            Revit, structural or MEP.
          </p>
        }
      />
      <Revelar>
        <ol className="grid rounded-3xl border border-(--pf-line) md:grid-cols-3">
          {fluxoBim.map((etapa, indice) => (
            <li
              key={etapa.titulo}
              className={cn(
                'relative bg-(--pf-surface) px-7.5 py-9 first:rounded-t-3xl last:rounded-b-3xl md:first:rounded-l-3xl md:first:rounded-tr-none md:last:rounded-r-3xl md:last:rounded-bl-none',
                indice > 0 && 'pf-bim-seta border-t border-(--pf-line) md:border-t-0 md:border-l',
              )}
            >
              <span className="text-xs font-medium text-(color:--pf-green-text) tabular-nums">
                {etapa.chave}
              </span>
              <h3 className="my-2.5 text-2xl font-semibold text-(color:--pf-head)">
                {etapa.titulo}
              </h3>
              <p className="text-[15px] text-(color:--pf-muted)">{etapa.texto}</p>
            </li>
          ))}
        </ol>
      </Revelar>
    </Faixa>
  )
}
