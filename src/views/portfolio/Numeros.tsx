'use client'

import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { cn } from '@/components/ui/cn'

import type { Numero } from './conteudo'

const formatar = (valor: number, casas = 0) => valor.toFixed(casas)

/** Número que conta de 0 até o valor quando aparece na tela (1,6 s, desacelerando no fim). */
function Contador({ valor, casas }: { valor: number; casas?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const visto = useInView(ref, { once: true, amount: 0.5 })
  const reduzir = useReducedMotion()
  const [atual, setAtual] = useState(0)

  useEffect(() => {
    if (!visto || reduzir) return
    const controle = animate(0, valor, {
      duration: 1.6,
      ease: [0.33, 1, 0.68, 1],
      onUpdate: setAtual,
    })
    return () => controle.stop()
  }, [visto, reduzir, valor])

  // Sem animação (ou antes de aparecer, para o Google), o valor final já está no HTML.
  const exibido = reduzir || !visto ? valor : atual
  return <span ref={ref}>{formatar(exibido, casas)}</span>
}

/** Faixa branca com os quatro números do canal e da carreira. */
export function Numeros({ itens }: { itens: Numero[] }) {
  return (
    <div className="border-y border-(--pf-line) bg-(--pf-surface)">
      <dl className="mx-auto grid max-w-content grid-cols-2 px-4 md:grid-cols-4">
        {itens.map((item, indice) => (
          <div
            key={item.legenda}
            className={cn(
              'flex flex-col-reverse justify-end border-(--pf-line) px-6 py-9 max-md:border-t md:border-l',
              indice % 2 === 1 && 'max-md:border-l',
              indice === 0 && 'md:border-l-0',
            )}
          >
            <dt className="text-sm text-(color:--pf-muted)">{item.legenda}</dt>
            <dd className="font-heading text-[clamp(34px,4vw,52px)] font-bold tracking-tight text-(color:--pf-green)">
              <Contador valor={item.valor} casas={item.casas} />
              {item.sufixo}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
