'use client'

import { useRef } from 'react'

import { usePertoDaTela } from './usePertoDaTela'
import { VideoDeFundo } from './VideoDeFundo'

/**
 * Prévia muda e em loop por cima da miniatura de uma `CaixaDeVideo`, para chamar a atenção. Só
 * carrega quando a caixa chega perto da tela e pausa quando sai (`VideoDeFundo`). O vídeo é mais
 * alto que a caixa para o título do YouTube ficar fora da vista. Com "reduzir movimento", fica só
 * a miniatura.
 */
export function PreviaDoVideo({ codigo, titulo }: { codigo: string; titulo: string }) {
  const caixa = useRef<HTMLSpanElement>(null)
  const perto = usePertoDaTela(caixa)

  return (
    <span ref={caixa} aria-hidden="true" className="absolute inset-0 overflow-hidden">
      {perto && <VideoDeFundo codigo={codigo} titulo={titulo} className="pf-video-previa" />}
    </span>
  )
}
