/** What a goal asks for, from the values of its form; amounts are integer cents. */
export interface GoalPlan {
  /** Month the goal ends, as the first day of it (`YYYY-MM-01`). */
  endsOn: string
  /** Amount to put aside in each month. */
  monthlyCents: number
  /** Number of months, this one left out. */
  months: number
}

const monthIndex = (day: string) =>
  Number(day.slice(0, 4)) * 12 + Number(day.slice(5, 7)) - 1

function monthStart(index: number) {
  const year = String(Math.floor(index / 12)).padStart(4, '0')
  const month = String((index % 12) + 1).padStart(2, '0')
  return `${year}-${month}-01`
}

/** The plan that ends in the month of `endsOn`, or `null` when that month is not after the one of `today`. */
export function goalPlanByDate(
  remainingCents: number,
  today: string,
  endsOn: string,
): GoalPlan | null {
  const months = monthIndex(endsOn) - monthIndex(today)
  if (months < 1) return null
  return {
    endsOn: monthStart(monthIndex(endsOn)),
    monthlyCents: Math.ceil(remainingCents / months),
    months,
  }
}

/** The plan that puts `monthlyCents` aside in each month, or `null` without an amount. */
export function goalPlanByAmount(
  remainingCents: number,
  today: string,
  monthlyCents: number,
): GoalPlan | null {
  if (monthlyCents <= 0) return null
  const months = Math.max(1, Math.ceil(remainingCents / monthlyCents))
  return {
    endsOn: monthStart(monthIndex(today) + months),
    monthlyCents,
    months,
  }
}
