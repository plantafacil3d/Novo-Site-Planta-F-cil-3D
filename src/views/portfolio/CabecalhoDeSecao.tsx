import type { ReactNode } from 'react'

import { cn } from '@/components/ui/cn'

/** Rótulo em caixa alta acima dos títulos do portfólio (verde do tema, legível sobre o fundo claro). */
export function Rotulo({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'text-xs font-semibold tracking-[0.22em] text-(color:--pf-green-text) uppercase',
        className,
      )}
    >
      {children}
    </p>
  )
}

/** Título grande de seção do portfólio (h2). */
export function TituloDeSecao({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <h2
      className={cn(
        'mt-3.5 max-w-[16ch] text-[clamp(34px,4.4vw,60px)] leading-[1.08] font-bold tracking-tight text-(color:--pf-head)',
        className,
      )}
    >
      {children}
    </h2>
  )
}

type CabecalhoDeSecaoProps = {
  rotulo: string
  titulo: string
  /** Texto ou ação à direita do título (quebra para baixo em tela estreita). */
  lateral?: ReactNode
  /** Cor do rótulo, quando o fundo da seção pede outra (ex.: azul no detalhamento técnico). */
  rotuloClassName?: string
}

/** Rótulo + título à esquerda e um complemento à direita, alinhados pela base. */
export function CabecalhoDeSecao({
  rotulo,
  titulo,
  lateral,
  rotuloClassName,
}: CabecalhoDeSecaoProps) {
  return (
    <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
      <div>
        <Rotulo className={rotuloClassName}>{rotulo}</Rotulo>
        <TituloDeSecao>{titulo}</TituloDeSecao>
      </div>
      {lateral}
    </div>
  )
}

/** Container das seções do portfólio: mesma largura do site, respiro vertical do original. */
export function Faixa({
  children,
  className,
  id,
  semTopo,
}: {
  children: ReactNode
  className?: string
  id?: string
  /** Sem respiro em cima (a seção continua a anterior). */
  semTopo?: boolean
}) {
  return (
    <section
      id={id}
      className={cn('scroll-mt-4 py-20 lg:py-30', semTopo && 'pt-0 lg:pt-0', className)}
    >
      <div className="relative mx-auto max-w-content px-4">{children}</div>
    </section>
  )
}
