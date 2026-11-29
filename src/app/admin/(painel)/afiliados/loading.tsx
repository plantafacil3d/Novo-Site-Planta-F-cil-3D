import { Skeleton } from '@/components/ui/Skeleton'

export default function AfiliadosAdminLoading() {
  return (
    <div role="status" aria-busy="true" className="flex flex-col gap-6">
      <span className="sr-only">Carregando afiliados…</span>
      <Skeleton className="h-9 w-40" />
      <Skeleton className="h-48 w-full" />
      <Skeleton className="h-64 w-full" />
    </div>
  )
}
