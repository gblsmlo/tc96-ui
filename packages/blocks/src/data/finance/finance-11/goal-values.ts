import type { SavingsGoal, SavingsGoalRow, SavingsGoalState } from './types'

/** The states of a goal, in the order of the Status filter. */
export const savingsGoalStates: readonly SavingsGoalState[] = [
  'on_time',
  'late',
  'reached',
  'paused',
]

/** The row of a goal: what is left of the target and the booleans the actions read. */
export function savingsGoalRowOf(goal: SavingsGoal): SavingsGoalRow {
  return {
    ...goal,
    canEdit: goal.canEdit === true,
    canOpen: goal.canOpen === true,
    leftCents: Math.max(goal.targetCents - goal.savedCents, 0),
    paused: goal.state === 'paused',
    reached: goal.state === 'reached',
  }
}

/** Saved over target as a ratio between 0 and 1; 0 for a goal with no target. */
export const savingsGoalShareOf = (goal: {
  savedCents: number
  targetCents: number
}): number =>
  goal.targetCents > 0
    ? Math.min(Math.max(goal.savedCents / goal.targetCents, 0), 1)
    : 0
