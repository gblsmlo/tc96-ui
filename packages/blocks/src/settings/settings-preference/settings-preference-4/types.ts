import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'

/** A currency the app supports. */
export interface SettingsPreference4Currency {
  /** Text shown for the currency, such as `Brazilian real (BRL)`. */
  label: string
  /** ISO 4217 code reported when the currency is picked, such as `BRL`. */
  value: string
}

/**
 * How an amount is written: the separator of thousands, then the decimal one.
 * `dot-comma` is 1.234,56, `comma-dot` is 1,234.56 and `space-comma` is
 * 1 234,56.
 */
export type SettingsPreference4AmountFormat =
  'comma-dot' | 'dot-comma' | 'space-comma'

/**
 * How a date is written, by the name `formatDate` takes: `dateNumeric` uses
 * digits only, `date` abbreviates the month and `dateLong` spells it.
 */
export type SettingsPreference4DateFormat = 'date' | 'dateLong' | 'dateNumeric'

/** The first day of the week. */
export type SettingsPreference4WeekStart = 'monday' | 'sunday'

/** The texts of the block; every key has an English default. */
export interface SettingsPreference4Labels extends SettingsLoadLabels {
  amountFormat: string
  /** Description of the amount format; `sample` is a large amount written in it. */
  amountFormatSample: (sample: string) => string
  calendarTitle: string
  currency: string
  /** Description of the currency; `sample` is an amount in it. */
  currencySample: (sample: string) => string
  dateFormat: string
  dateFormatOption: (format: SettingsPreference4DateFormat) => string
  /** Description of the date format; `sample` is the sample day written in it. */
  dateFormatSample: (sample: string) => string
  moneyTitle: string
  monthStartDay: string
  monthStartDayOption: (day: number) => string
  /**
   * Description of the day the month starts: the name of the financial month
   * that holds the sample day, with its first and last day.
   */
  monthStartDaySample: (month: string, from: string, to: string) => string
  weekStart: string
  weekStartOption: (weekStart: SettingsPreference4WeekStart) => string
  /**
   * Description of the first day of the week: the first and last day of the
   * week that holds the sample day.
   */
  weekStartSample: (from: string, to: string) => string
}

/** Props of SettingsPreference4. */
export interface SettingsPreference4Props extends SettingsLoadProps {
  /** How an amount is written; value of its select. */
  amountFormat: SettingsPreference4AmountFormat
  /** Merged into the root element's classes. */
  className?: string
  /** The currencies the app supports, in the order of the select. */
  currencies: SettingsPreference4Currency[]
  /** ISO 4217 code of the chosen currency; value of its select. */
  currency: string
  /** How a date is written; value of its select. */
  dateFormat: SettingsPreference4DateFormat
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsPreference4Labels>
  /**
   * BCP 47 locale of the samples: the names of months and weekdays and the
   * place of the currency symbol. Defaults to `en-US`.
   */
  locale?: string
  /** The day the financial month starts, from 1 to 28; value of its select. */
  monthStartDay: number
  /**
   * Called with the format when another amount format is picked. Without it
   * the select is disabled.
   */
  onAmountFormatChange?: (format: SettingsPreference4AmountFormat) => void
  /**
   * Called with the ISO 4217 code when another currency is picked. Without it
   * the select is disabled.
   */
  onCurrencyChange?: (currency: string) => void
  /**
   * Called with the format when another date format is picked. Without it the
   * select is disabled.
   */
  onDateFormatChange?: (format: SettingsPreference4DateFormat) => void
  /**
   * Called with the day, from 1 to 28, when another day is picked for the
   * start of the month. Without it the select is disabled.
   */
  onMonthStartDayChange?: (day: number) => void
  /**
   * Called with the day when another first day of the week is picked. Without
   * it the select is disabled.
   */
  onWeekStartChange?: (weekStart: SettingsPreference4WeekStart) => void
  /**
   * The day the samples of the calendar are written for, as `YYYY-MM-DD`,
   * usually today. The block never reads the clock; a malformed day leaves
   * those samples out.
   */
  sampleDay: string
  /** The first day of the week; value of its select. */
  weekStart: SettingsPreference4WeekStart
}
