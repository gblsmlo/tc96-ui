const minutesInDay = 1440

function within(minutes: number): number | null {
  return minutes <= minutesInDay ? minutes : null
}

/**
 * Reads a duration as a person types it: `1:30`, `1h30`, `90min`, `1.5` or
 * `1,5`. A plain number up to 12 is hours, and a larger one is minutes.
 *
 * @returns The minutes, `0` for an empty text, or `null` when the text is not
 * a duration or is longer than a day.
 */
export function parseDuration(text: string): number | null {
  const value = text.toLowerCase().replace(/\s+/g, '')
  if (!value) return 0

  const clock = /^(\d{1,2})(?::|h)([0-5]?\d)(?:m|min)?$/.exec(value)
  if (clock) return within(Number(clock[1]) * 60 + Number(clock[2]))

  const unit = /^(\d+(?:[.,]\d+)?)(h|m|min)?$/.exec(value)
  if (!unit) return null
  const amount = Number(unit[1]?.replace(',', '.'))
  const isHours = unit[2] ? unit[2] === 'h' : amount <= 12
  return within(Math.round(isHours ? amount * 60 : amount))
}

/** Writes minutes as `h:mm`. */
export function formatDuration(minutes: number): string {
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`
}

/** Writes seconds as `h:mm:ss`. */
export function formatElapsed(seconds: number): string {
  return `${formatDuration(Math.floor(seconds / 60))}:${String(seconds % 60).padStart(2, '0')}`
}

/** Adds the minutes of a list. */
export function sumMinutes(items: readonly { minutes: number }[]): number {
  return items.reduce((sum, item) => sum + item.minutes, 0)
}
