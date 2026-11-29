import type { AfiliadoAdminRepository } from './AfiliadoAdminRepository'
import { SupabaseAfiliadoAdminRepository } from './SupabaseAfiliadoAdminRepository'

export type { AfiliadoAdminRepository } from './AfiliadoAdminRepository'
export const afiliadoAdminRepository: AfiliadoAdminRepository =
  new SupabaseAfiliadoAdminRepository()
