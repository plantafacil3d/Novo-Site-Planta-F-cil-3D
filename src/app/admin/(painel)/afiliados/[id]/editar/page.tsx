import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { z } from 'zod'

import { buscarIdiomaParaEditar } from '@/features/afiliados'
import { IdiomaFormAdminView } from '@/views/admin/IdiomaFormAdminView'

export const metadata: Metadata = { title: 'Editar idioma' }

type EditarIdiomaPageProps = { params: Promise<{ id: string }> }

const schemaId = z.uuid()

export default async function EditarIdiomaPage({ params }: EditarIdiomaPageProps) {
  // O `id` vem da URL, entrada não confiável (skill `seguranca` §5): valida antes de usar.
  const idValido = schemaId.safeParse((await params).id)
  if (!idValido.success) notFound()

  // `buscarIdiomaParaEditar` confere o administrador antes de ler.
  const idioma = await buscarIdiomaParaEditar(idValido.data)
  if (!idioma) notFound()

  return <IdiomaFormAdminView idioma={idioma} />
}
