'use client'

import { useState } from 'react'

import { VisualizadorDeVideo } from '@/components/shared/VisualizadorDeVideo'
import { cn } from '@/components/ui/cn'
import { Icon } from '@/components/ui/Icon'

import { CabecalhoDeSecao, Faixa } from './CabecalhoDeSecao'
import { filtrosDeProjeto, projetos, type ProjetoDoPortfolio, type TipoDeProjeto } from './conteudo'
import { MiniaturaDoYoutube } from './MiniaturaDoYoutube'
import { Revelar } from './Revelar'

/** "Projetos selecionados": filtros e 6 cards (3 colunas); cada card abre o tour em tela cheia. */
export function ProjetosSelecionados() {
  const [filtro, setFiltro] = useState<TipoDeProjeto | 'todos'>('todos')
  const [aberto, setAberto] = useState<ProjetoDoPortfolio | null>(null)
  const visiveis = projetos.filter((projeto) => filtro === 'todos' || projeto.tipo === filtro)

  return (
    <Faixa id="projetos">
      <CabecalhoDeSecao
        rotulo="Selected projects"
        titulo="Real homes, rendered in real time."
        lateral={
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {filtrosDeProjeto.map((opcao) => {
              const ativo = filtro === opcao.valor
              return (
                <button
                  key={opcao.valor}
                  type="button"
                  aria-pressed={ativo}
                  onClick={() => setFiltro(opcao.valor)}
                  className={cn(
                    'min-h-11 rounded-full border px-4 text-sm font-medium transition-colors duration-150',
                    ativo
                      ? 'border-(--pf-green) bg-(--pf-green) text-(color:--pf-on-green)'
                      : 'border-(--pf-line) bg-(--pf-surface) text-(color:--pf-txt2) hover:border-(--pf-green) hover:bg-(--pf-green) hover:text-(color:--pf-on-green)',
                  )}
                >
                  {opcao.rotulo}
                </button>
              )
            })}
          </div>
        }
      />

      <ul className="grid gap-4.5 sm:grid-cols-2 lg:grid-cols-3">
        {visiveis.map((projeto, indice) => (
          <Revelar key={projeto.codigo} as="li" atraso={indice % 4}>
            <button
              type="button"
              onClick={() => setAberto(projeto)}
              aria-label={`Watch the tour: ${projeto.titulo}, ${projeto.detalhes}`}
              className="group pf-sombra-card relative isolate block aspect-16/10 w-full overflow-hidden rounded-2xl bg-(--pf-surface-3) text-left max-lg:aspect-[4/3.2]"
            >
              <MiniaturaDoYoutube
                codigo={projeto.codigo}
                alt=""
                sizes="(min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-800 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-107"
              />
              <span aria-hidden="true" className="pf-degrade-card absolute inset-0 z-1" />
              <span
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 z-2 grid size-14 -translate-1/2 scale-80 place-items-center rounded-full bg-(--pf-green) opacity-0 transition duration-350 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
              >
                <Icon name="play" className="ml-0.5 size-4.5 fill-current text-fg-inverse" />
              </span>
              <span className="absolute inset-x-0 bottom-0 z-2 px-5.5 py-5">
                <span className="mb-1 block font-heading text-lg font-semibold text-fg-inverse lg:text-xl">
                  {projeto.titulo}
                </span>
                <span className="block text-sm font-medium text-fg-inverse/75">
                  {projeto.detalhes}
                </span>
              </span>
            </button>
          </Revelar>
        ))}
      </ul>

      <VisualizadorDeVideo
        src={`https://youtu.be/${aberto?.codigo ?? ''}`}
        open={aberto !== null}
        onClose={() => setAberto(null)}
        labelFechar="Close"
        label={aberto ? `Tour: ${aberto.titulo}` : 'Project tour'}
      />
    </Faixa>
  )
}
