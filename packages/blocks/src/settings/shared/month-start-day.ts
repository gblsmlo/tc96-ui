const first = 1
const last = 28

/**
 * The days a financial month may start on, 1 to 28, so every month of the
 * year has that day.
 */
export const monthStartDays: readonly number[] = Array.from(
  { length: last - first + 1 },
  (_, index) => first + index,
)

/**
 * Brings a start day into the range a financial month accepts, 1 to 28.
 *
 * @param startDay - The day asked for.
 */
export function clampMonthStartDay(startDay: number): number {
  if (!Number.isFinite(startDay)) return first
  return Math.min(last, Math.max(first, Math.trunc(startDay)))
}
