import type { FinanceRecordBase } from '../shared/types'

/** Where a goal stands: saving at the pace that reaches it on its date, behind that pace, already reached, or paused. The consumer derives it. */
export type SavingsGoalState = 'late' | 'on_time' | 'paused' | 'reached'

/** An amount to reach by a date, with what is already saved for it. */
export interface SavingsGoal extends FinanceRecordBase {
  /** Contribute, Edit, Pause, Resume and Archive are offered only when `true`. */
  canEdit?: boolean
  /** The day the goal is meant to be reached, as `YYYY-MM-DD`; `null` for a goal with no date. */
  endsOn: string | null
  /** The amount a month that reaches the goal on its date, in integer cents. It arrives ready; `null` when no amount applies, as in a reached or a paused goal. */
  monthlyCents: number | null
  /** The goal opens (reports `open`) only when `true`. */
  canOpen?: boolean
  /** Id of whose goal it is, in the `owners` catalog: a person, or the house, the entry of the catalog that carries the `house` icon. `null` for a goal with no owner. */
  ownerId: string | null
  /** What is already saved, in integer cents. */
  savedCents: number
  state: SavingsGoalState
  /** What the goal costs, in integer cents. */
  targetCents: number
}

/** A goal as `finance11Definition` lists it, with what `savingsGoalRowOf` derives: the amount left and the booleans the actions read. */
export interface SavingsGoalRow extends SavingsGoal {
  canEdit: boolean
  canOpen: boolean
  /** Target less saved, never below zero. */
  leftCents: number
  /** The goal is paused: Resume takes the place of Pause. */
  paused: boolean
  /** The goal is reached: Contribute and Pause are not offered. */
  reached: boolean
}
