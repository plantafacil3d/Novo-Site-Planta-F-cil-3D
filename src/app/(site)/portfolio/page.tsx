import type { Metadata } from 'next'

import { PortfolioView } from '@/views/PortfolioView'

const title = 'Portfolio · Herkullys de Sousa Silva'
const description =
  'Portfolio of Herkullys de Sousa Silva: architect and urban planner, complete residential projects, BIM in Archicad and real-time visualization in Unreal Engine 5.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/portfolio' },
  openGraph: {
    title: `${title} | Planta Fácil 3D`,
    description,
    url: '/portfolio',
    siteName: 'Planta Fácil 3D',
    locale: 'en_US',
    type: 'profile',
  },
}

export default function PortfolioPage() {
  return <PortfolioView />
}
