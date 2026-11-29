import type { Metadata } from 'next'

import { AfiliadosAdminView } from '@/views/admin/AfiliadosAdminView'

export const metadata: Metadata = { title: 'Afiliados' }

type AfiliadosAdminPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function AfiliadosAdminPage({ searchParams }: AfiliadosAdminPageProps) {
  const { salvo } = await searchParams
  return <AfiliadosAdminView salvo={salvo === '1'} />
}
