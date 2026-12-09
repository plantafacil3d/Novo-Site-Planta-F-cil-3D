'use client'

import { useEffect, useState, type RefObject } from 'react'

/**
 * Vira `true` (uma vez só) quando o elemento chega a 300px da tela. Serve para carregar vídeos só
 * quando a pessoa se aproxima deles, sem pesar a abertura da página.
 */
export function usePertoDaTela(alvo: RefObject<Element | null>): boolean {
  const [perto, setPerto] = useState(false)

  useEffect(() => {
    const elemento = alvo.current
    if (!elemento) return
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada?.isIntersecting) {
          setPerto(true)
          observador.disconnect()
        }
      },
      { rootMargin: '300px' },
    )
    observador.observe(elemento)
    return () => observador.disconnect()
  }, [alvo])

  return perto
}
