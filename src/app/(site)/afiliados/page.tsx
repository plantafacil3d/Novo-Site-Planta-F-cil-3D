import type { Metadata } from 'next'

import { AfiliadosView } from '@/views/AfiliadosView'

// O painel renova a página ao salvar; os 10 minutos são a rede de segurança (como a home).
export const revalidate = 600

const title = 'Afiliados'
const description =
  'Programa de afiliados da Planta Fácil 3D: indique nossos projetos e ganhe comissão por cada venda feita pelo seu link. Veja os links de afiliação e as regras do programa.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/afiliados' },
  openGraph: {
    title: `${title} | Planta Fácil 3D`,
    description,
    url: '/afiliados',
    siteName: 'Planta Fácil 3D',
    locale: 'pt_BR',
    type: 'website',
  },
}

export default function AfiliadosPage() {
  return <AfiliadosView />
}
