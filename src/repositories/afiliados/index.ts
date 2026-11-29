import type { AfiliadoRepository } from './AfiliadoRepository'
import { SupabaseAfiliadoRepository } from './SupabaseAfiliadoRepository'

export type { AfiliadoRepository } from './AfiliadoRepository'
export const afiliadoRepository: AfiliadoRepository = new SupabaseAfiliadoRepository()
