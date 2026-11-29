'use client'

import { ErrorState } from '@/components/shared/ErrorState'

/** Erro inesperado ao carregar a tela de afiliados do painel. */
export default function AfiliadosAdminError({ reset }: { reset: () => void }) {
  return (
    <ErrorState
      title="Não foi possível carregar os afiliados"
      description="Aconteceu um problema do nosso lado. Tente novamente em instantes."
      onRetry={reset}
    />
  )
}
