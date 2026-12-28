/** The share of the limit from which a card is near it. */
export const creditCardNearLimitShare = 0.8

/** How far the use of a card is from its limit: `near` from 80% of it, `over` above it. */
export type CreditCardLimitLevel = 'near' | 'ok' | 'over'

export interface CreditCardUsage {
  /** What is left of the limit, in integer cents; never below zero. */
  availableCents: number
  level: CreditCardLimitLevel
}

/** What is left of the limit of a card and how close its use is to it. A card with no limit is over as soon as it holds a purchase. */
export function creditCardUsageOf({
  limitCents,
  usedCents,
}: Readonly<{ limitCents: number; usedCents: number }>): CreditCardUsage {
  const limit = Math.max(0, limitCents)
  const used = Math.max(0, usedCents)
  const availableCents = Math.max(0, limit - used)
  if (used > limit) return { availableCents, level: 'over' }
  if (limit > 0 && used >= limit * creditCardNearLimitShare)
    return { availableCents, level: 'near' }
  return { availableCents, level: 'ok' }
}
