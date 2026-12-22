import type { RevenueFormat, RevenuePerson } from '../shared/types'

export type RevenueRegionsHealth = 'atRisk' | 'healthy' | 'watch'

export type RevenueRegionsPerson = RevenuePerson

export interface RevenueRegion {
  description: string
  id: string
  label: string
}

export interface RevenueRegionsAccount {
  arr: number
  health: RevenueRegionsHealth
  id: string
  name: string
  nrr: number
  /** The row opens the account (reports `open`) only when `true`. */
  openable?: boolean
  owner: RevenueRegionsPerson
  regionId: string
  renewal: string
}

export interface RevenueRegionsPartsOptions {
  /** Number and date formats of the cells; `Revenue2` builds them from `currency` and `locale`. */
  readonly format: RevenueFormat
  /** The regions, whose description the group row shows under Responsável. */
  readonly regions: readonly RevenueRegion[]
  /** The search text; without it the toolbar has no search field. */
  readonly search?: string
  /** Draws Exportar, which reports the `export` event. */
  readonly exportable: boolean
  /** Draws Expandir tudo or Recolher tudo, which reports the `collapseGroups` event. */
  readonly collapsible: boolean
}
