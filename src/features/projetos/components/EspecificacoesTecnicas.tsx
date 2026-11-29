import { useId } from 'react'

import { Dica } from '@/components/ui/Dica'
import { Icon, type IconName } from '@/components/ui/Icon'

import { textosDeEspecificacao } from '../conteudo'
import {
  formatarArea,
  formatarMetros,
  listarChavesDeEspecificacao,
  simNao,
  type ChaveEspecificacao,
} from '../rules'
import type { ProjetoDetalhe } from '../types'

const icones: Record<ChaveEspecificacao, IconName> = {
  larguraTerreno: 'move-horizontal',
  profundidadeTerreno: 'move-vertical',
  areaConstruida: 'house',
  quartos: 'bed-single',
  suites: 'bed-double',
  suiteMaster: 'bed-double',
  banheiros: 'bath',
  lavabo: 'toilet',
  vagas: 'car',
  pavimentos: 'layers',
  piscina: 'waves',
  areaGourmet: 'utensils',
}

function valorDe(chave: ChaveEspecificacao, projeto: ProjetoDetalhe): string {
  switch (chave) {
    case 'larguraTerreno':
      return formatarMetros(projeto.larguraM)
    case 'profundidadeTerreno':
      return formatarMetros(projeto.profundidadeM)
    case 'areaConstruida':
      return formatarArea(projeto.areaConstruidaM2)
    case 'quartos':
      return String(projeto.quartos)
    case 'suites':
      return String(projeto.suites)
    case 'suiteMaster':
      return String(projeto.suiteMaster)
    case 'banheiros':
      return String(projeto.banheiros)
    case 'lavabo':
      return String(projeto.lavabo)
    case 'vagas':
      return String(projeto.vagas)
    case 'pavimentos':
      return String(projeto.pavimentos)
    case 'piscina':
      return simNao(projeto.piscina)
    case 'areaGourmet':
      return 'Sim'
  }
}

/**
 * Faixa com as medidas do terreno e da construção, cada uma com seu ícone. Quais itens aparecem
 * é decidido por `listarChavesDeEspecificacao` (`rules.ts`), a mesma lista que alimenta o
 * `GlossarioEspecificacoes` logo abaixo.
 */
export function EspecificacoesTecnicas({ projeto }: { projeto: ProjetoDetalhe }) {
  const headingId = useId()
  const chaves = listarChavesDeEspecificacao(projeto)

  return (
    <section aria-labelledby={headingId} className="mx-auto max-w-content px-4 py-6">
      <h2 id={headingId} className="sr-only">
        Especificações técnicas
      </h2>
      <dl className="grid grid-cols-2 gap-6 rounded-lg bg-subtle p-6 sm:grid-cols-3 lg:grid-cols-6">
        {chaves.map((chave) => (
          // O item inteiro é o gatilho da Dica (`gatilho="area"`): no hover ele vira um cartão claro e
          // o ícone cresce; o balão com a explicação abre logo abaixo. `-m-3 p-3`: o destaque ganha
          // respiro sem mudar o lugar do conteúdo.
          <div
            key={chave}
            className="group relative -m-3 flex flex-col items-start gap-2 rounded-md p-3 transition-[background-color,box-shadow] duration-250 ease-standard hover:bg-surface hover:shadow-md has-focus-visible:bg-surface has-focus-visible:shadow-md"
          >
            <Icon
              name={icones[chave]}
              className="size-6 text-primary transition-transform duration-250 ease-standard group-hover:scale-110"
              strokeWidth={1.5}
            />
            <div>
              <dt className="text-xs text-fg-muted">
                {textosDeEspecificacao[chave].label}
                <Dica
                  gatilho="area"
                  rotulo={textosDeEspecificacao[chave].label}
                  texto={textosDeEspecificacao[chave].explicacao}
                />
              </dt>
              <dd className="font-semibold">{valorDe(chave, projeto)}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  )
}
