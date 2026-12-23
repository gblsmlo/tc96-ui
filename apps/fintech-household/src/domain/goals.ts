import { monthOf, monthsBetween } from './days.ts'
import type { Day, Goal, GoalProgress } from './types.ts'

export function goalProgress(
  { contributions, dueOn, targetCents }: Goal,
  today: Day,
): GoalProgress {
  const savedCents = contributions.reduce(
    (total, { amountCents }) => total + amountCents,
    0,
  )
  const remainingCents = Math.max(0, targetCents - savedCents)
  if (remainingCents === 0)
    return {
      monthlyNeededCents: 0,
      remainingCents,
      savedCents,
      status: 'reached',
    }
  if (today > dueOn)
    return {
      monthlyNeededCents: remainingCents,
      remainingCents,
      savedCents,
      status: 'late',
    }
  const months = Math.max(1, monthsBetween(monthOf(today), monthOf(dueOn)))
  return {
    monthlyNeededCents: Math.ceil(remainingCents / months),
    remainingCents,
    savedCents,
    status: 'active',
  }
}
