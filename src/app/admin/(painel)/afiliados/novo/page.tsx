import type { Metadata } from 'next'

import { exigirAdmin } from '@/features/admin'
import { IdiomaFormAdminView } from '@/views/admin/IdiomaFormAdminView'

export const metadata: Metadata = { title: 'Cadastrar idioma' }

export default async function NovoIdiomaPage() {
  await exigirAdmin()
  return <IdiomaFormAdminView />
}
