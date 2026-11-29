import type { ReactNode } from 'react'

import { cn } from '@/components/ui/cn'
import { Icon } from '@/components/ui/Icon'

type Tom = 'permitido' | 'proibido' | 'neutro' | 'importante'

/** Item de uma lista de regras; `destaque` sai em negrito no começo (ex.: "Promessas enganosas:"). */
export type ItemDeRegra = { destaque?: string; texto: string }

type QuadroDeRegrasProps = {
  tom: Tom
  titulo: string
  /** Lista com ícone de check (permitido) ou de "x" (proibido). */
  itens?: readonly ItemDeRegra[]
  /** Parágrafos e exemplos, nos quadros sem lista. */
  children?: ReactNode
}

const iconeDoTom = {
  permitido: { name: 'circle-check', className: 'text-success-solid' },
  proibido: { name: 'circle-x', className: 'text-danger-solid' },
} as const

/**
 * Cartão de uma regra do programa de afiliados: título com linha embaixo e, abaixo, a lista
 * (permitido/proibido) ou os parágrafos. O tom `importante` usa o fundo de aviso.
 */
export function QuadroDeRegras({ tom, titulo, itens, children }: QuadroDeRegrasProps) {
  const importante = tom === 'importante'
  const icone = tom === 'permitido' || tom === 'proibido' ? iconeDoTom[tom] : null

  return (
    <div
      className={cn(
        'rounded-lg border px-4 py-5 sm:px-6',
        importante ? 'border-warning-border bg-warning-subtle' : 'border-border bg-surface',
      )}
    >
      <h3
        className={cn(
          'flex items-center gap-2.5 border-b pb-3.5 text-lg font-semibold',
          importante ? 'border-warning-border' : 'border-border',
        )}
      >
        {icone && <Icon name={icone.name} className={cn('size-5 shrink-0', icone.className)} />}
        {titulo}
      </h3>

      {icone && itens && (
        <ul>
          {itens.map((item) => (
            <li key={item.texto} className="flex items-start gap-3 pt-3.5 text-sm">
              <Icon name={icone.name} className={cn('mt-px size-5 shrink-0', icone.className)} />
              <span>
                {item.destaque && <strong>{item.destaque} </strong>}
                {item.texto}
              </span>
            </li>
          ))}
        </ul>
      )}

      {children && <div className="flex flex-col gap-3.5 pt-3.5 text-sm">{children}</div>}
    </div>
  )
}

/** Exemplo dentro de um quadro: faixa verde (uso permitido) ou vermelha (uso proibido). */
export function ExemploDeUso({
  tom,
  titulo,
  children,
}: {
  tom: 'certo' | 'errado'
  titulo: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        'rounded-md border-l-4 px-4 py-3.5',
        tom === 'certo'
          ? 'border-success-solid bg-success-subtle'
          : 'border-danger-solid bg-danger-subtle',
      )}
    >
      <strong className="mb-1 block">{titulo}</strong>
      {children}
    </div>
  )
}
