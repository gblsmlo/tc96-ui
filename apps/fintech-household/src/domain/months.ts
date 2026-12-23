import { addDays, addMonths, dayNumberOf, dayOfMonth, monthOf } from './days.ts'
import type { Day, FinancialMonth, Month, Person, Workspace } from './types.ts'

export const financialMonth = (
  month: Month,
  startDay: number,
): FinancialMonth => ({
  end: addDays(dayOfMonth(addMonths(month, 1), startDay), -1),
  month,
  start: dayOfMonth(month, startDay),
})

export const financialMonthOf = (
  day: Day,
  startDay: number,
): FinancialMonth => {
  const month = monthOf(day)
  return financialMonth(
    dayNumberOf(day) >= startDay ? month : addMonths(month, -1),
    startDay,
  )
}

export const startDayOf = (
  workspace: Pick<Workspace, 'kind' | 'monthStartDay'>,
  person: Pick<Person, 'monthStartDay'>,
): number =>
  workspace.kind === 'home'
    ? (workspace.monthStartDay ?? 1)
    : person.monthStartDay

export const inMonth = (day: Day, { end, start }: FinancialMonth): boolean =>
  day >= start && day <= end
