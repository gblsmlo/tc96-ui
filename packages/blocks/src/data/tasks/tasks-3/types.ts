import type { DataPriority } from '../../shared/properties/data-priority'
import type { DataPerson } from '../../shared/properties/types'

/** A person the product suggests for a task. */
export interface TaskCandidate {
  /** Load of the week as a ratio of the capacity: `0.6` is 60%. */
  load: number
  person: DataPerson
  /** Why this person, such as `Did 4 similar tasks`. */
  reason: string
}

/** A task with no one on it, as `tasks3Definition` lists it. */
export interface UnassignedTask {
  /** People suggested, the best first. */
  candidates: readonly TaskCandidate[]
  /** Due date, as `YYYY-MM-DD`. */
  dueOn: string | null
  /** Estimate, already written for the reader; `null` without one. */
  estimate: string | null
  id: string
  overdue?: boolean
  priority: DataPriority | null
  project: string
  /** Id of the candidate the task was proposed to and who did not answer yet. */
  proposedTo: string | null
  title: string
}

/** The payload of the `propose` and `withdraw` events. */
export interface TaskProposal {
  personId: string
  taskId: string
}

export type Tasks3PartsOptions = Readonly<Record<never, never>>
