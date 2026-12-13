import { formatAmount } from '@tc96/core/helpers/format'

const ptBrAmount = /^(0|[1-9]\d{0,2}(?:\.\d{3})+|[1-9]\d*)(?:,(\d{1,2}))?$/

export function formatCents(
  cents: number,
  { currency, locale }: { currency: string; locale: string },
): string {
  return formatAmount(cents / 100, { currency, locale })
}

export function parseCents(text: string | null): number | null {
  const cleaned = (text ?? '').replace(/R\$|\s/g, '')
  if (cleaned === '') return null
  const match = ptBrAmount.exec(cleaned)
  if (!match) return Number.NaN
  const integer = (match[1] ?? '').replace(/\./g, '')
  const cents = Number(`${integer}${(match[2] ?? '').padEnd(2, '0')}`)
  return Number.isSafeInteger(cents) ? cents : Number.NaN
}

export function parseWhole(text: string | null): number | null {
  const cleaned = (text ?? '').trim()
  if (cleaned === '') return null
  if (!/^\d{1,9}$/.test(cleaned)) return Number.NaN
  return Number(cleaned)
}
