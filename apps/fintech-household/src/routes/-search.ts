import type { Month } from '../domain/types.ts'

type RawSearch = Record<string, unknown>

const monthOf = (value: unknown): Month | undefined =>
  typeof value === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(value)
    ? value
    : undefined

/** A malformed month falls back to the current one. */
export const monthSearch = ({ month }: RawSearch): { month?: Month } => ({
  month: monthOf(month),
})

export const invoiceSearch = ({ invoice }: RawSearch): { invoice?: Month } => ({
  invoice: monthOf(invoice),
})

/** Keeps only a path of the app: another site in the link would be an open redirect. */
export const redirectSearch = ({
  redirect,
}: RawSearch): { redirect?: string } => ({
  redirect:
    typeof redirect === 'string' && /^\/(?![/\\])/.test(redirect)
      ? redirect
      : undefined,
})
