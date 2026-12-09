'use client'

import { motion, useReducedMotion } from 'motion/react'
import type { CSSProperties, ReactNode } from 'react'

type RevelarProps = {
  children: ReactNode
  /** Atraso em passos de 80ms (0 a 4), para itens lado a lado entrarem em sequência. */
  atraso?: number
  className?: string
  style?: CSSProperties
  as?: 'div' | 'li' | 'figure' | 'article'
}

/**
 * Sobe e aparece quando entra na tela (uma vez só), como no portfólio original. O conteúdo já vem
 * no HTML do servidor (o Google lê tudo); só a animação depende do navegador. Com "reduzir
 * movimento" ligado no sistema, aparece direto.
 */
export function Revelar({ children, atraso = 0, className, style, as = 'div' }: RevelarProps) {
  const reduzir = useReducedMotion()
  const Componente = motion[as]

  if (reduzir) {
    const Simples = as
    return (
      <Simples className={className} style={style}>
        {children}
      </Simples>
    )
  }

  return (
    <Componente
      className={className}
      style={style}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1], delay: atraso * 0.08 }}
    >
      {children}
    </Componente>
  )
}
