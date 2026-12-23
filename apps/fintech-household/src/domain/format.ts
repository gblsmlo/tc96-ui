import { addDays } from './days.ts'
import type { Cents, Day, FinancialMonth, Month } from './types.ts'

const timeZone = 'America/Sao_Paulo'

const money = new Intl.NumberFormat('pt-BR', {
  currency: 'BRL',
  style: 'currency',
})
const shortDay = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
})
const month = new Intl.DateTimeFormat('pt-BR', {
  month: 'long',
  timeZone: 'UTC',
  year: 'numeric',
})
const time = new Intl.DateTimeFormat('pt-BR', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone,
})
const localDay = new Intl.DateTimeFormat('en-CA', { timeZone })

const dateOf = (value: Day) => new Date(`${value}T00:00:00Z`)

export const formatCents = (cents: Cents): string => money.format(cents / 100)

/** `23/12/2026`. */
export const formatDay = (value: Day): string => {
  const [year, monthNumber, dayNumber] = value.split('-')
  return `${dayNumber}/${monthNumber}/${year}`
}

/** `23 de dez.` */
export const formatShortDay = (value: Day): string =>
  shortDay.format(dateOf(value))

/** `Dezembro de 2026`. */
export const formatMonth = (value: Month): string => {
  const name = month.format(dateOf(`${value}-01`))
  return name.charAt(0).toUpperCase() + name.slice(1)
}

/** `5 de dez. a 4 de jan.` */
export const formatRange = ({
  end,
  start,
}: Pick<FinancialMonth, 'end' | 'start'>): string =>
  `${formatShortDay(start)} a ${formatShortDay(end)}`

/** The local day of an ISO instant. */
export const dayOfInstant = (instant: string): Day =>
  localDay.format(new Date(instant))

/** `Hoje, 09:30`, `Ontem, 09:30` or `20 de dez., 09:30`. */
export const formatInstant = (instant: string, today: Day): string => {
  const date = dayOfInstant(instant)
  const name =
    date === today
      ? 'Hoje'
      : date === addDays(today, -1)
        ? 'Ontem'
        : formatShortDay(date)
  return `${name}, ${time.format(new Date(instant))}`
}
