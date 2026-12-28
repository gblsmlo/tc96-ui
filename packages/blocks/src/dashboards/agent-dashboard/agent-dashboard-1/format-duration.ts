import { defaultDashboardLocale } from '../../shared/format'

type DurationUnit = 'hour' | 'minute' | 'second'

/** Writes a duration in its two largest units: `8.4s`, `1m 24s`, `1h 5m`. */
export function createDurationFormatter(locale = defaultDashboardLocale) {
  const write = (value: number, unit: DurationUnit, digits = 0) =>
    new Intl.NumberFormat(locale, {
      maximumFractionDigits: digits,
      style: 'unit',
      unit,
      unitDisplay: 'narrow',
    }).format(value)

  return (milliseconds: number) => {
    const seconds = Math.round(milliseconds / 1000)
    if (seconds < 60) {
      return write(Math.min(milliseconds / 1000, 59.9), 'second', 1)
    }
    if (seconds < 3600) {
      return `${write(Math.floor(seconds / 60), 'minute')} ${write(seconds % 60, 'second')}`
    }
    const minutes = Math.round(seconds / 60)
    return `${write(Math.floor(minutes / 60), 'hour')} ${write(minutes % 60, 'minute')}`
  }
}
