import type { DataPerson } from '../../shared/properties/types'

/** Whether a person has room, by the load of the week. */
export type WorkloadLevel = 'balanced' | 'free' | 'over'

/** Work and room of a person in one week, in hours. */
export interface WorkloadWeek {
  /** Hours the person can work, without the time off. */
  capacity: number
  id: string
  /** Name of the week, already written for the reader. */
  label: string
  /** Hours of the tasks planned for the week. */
  planned: number
}

/** A person as `team2Definition` lists them. */
export interface TeamWorkload {
  id: string
  name: string
  person: DataPerson
  /** Role of the person in the team. */
  role: string
  /** Time off in the weeks shown, already written for the reader. */
  timeOff: string | null
  /** Tasks with no estimate, which the load does not count. */
  unestimated: number
  /** This week first, then the next ones. */
  weeks: readonly WorkloadWeek[]
}

export interface TeamWorkloadPartsOptions {
  /** Ratio of planned to capacity from which a week is over. */
  readonly overFrom: number
}
