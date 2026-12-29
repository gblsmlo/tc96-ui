import type { DataPerson } from '../../shared/properties/types'

export type ModuleStatus = 'backlog' | 'done' | 'in-progress' | 'planned'

/** A module as `modules1Definition` lists it. */
export interface Module {
  /** The address the module answers on. */
  domain: string
  /** The last day of the delivery window, as `YYYY-MM-DD`. */
  endsOn: string
  /** A favorite of the person: a star after the name and the Favorites filter. */
  favorite?: boolean
  id: string
  kind: string
  name: string
  /** The row opens the module (reports `open`) only when `true`. */
  openable?: boolean
  owner: DataPerson
  /** The first day of the delivery window, as `YYYY-MM-DD`. */
  startsOn: string
  status: ModuleStatus
  tasksDone: number
  tasksTotal: number
}

export interface ModulePartsOptions {
  /** The search text the search field shows; without it the toolbar has no search field. */
  readonly search?: string
}
