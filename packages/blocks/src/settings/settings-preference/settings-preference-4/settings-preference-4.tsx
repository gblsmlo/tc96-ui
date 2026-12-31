import { useLocaleTag } from '@tc96/primitives/lib/locale'
import {
  addCalendarDays,
  parseCalendarDateKey,
  startOfWeek,
} from '@tc96/core/helpers/calendar-date'
import { formatDate } from '@tc96/core/helpers/date'
import { SettingsFields } from '@tc96/patterns/setting-surface/composition/settings-fields/settings-fields'
import { SettingsSection } from '@tc96/patterns/setting-surface/composition/settings-section/settings-section'
import {
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/setting-surface/composition/settings-section/settings-section-header'
import { cn } from '@tc96/utils'
import {
  clampMonthStartDay,
  monthStartDays,
} from '../../shared/month-start-day'
import { settingsLoadState } from '../../shared/settings-load-state'
import { amountFormats, formatAmountAs } from './amount-format'
import { financialMonthOf } from './financial-month'
import { defaultSettingsPreference4Labels } from './labels'
import { SettingsPreference4Skeleton } from './settings-preference-4-skeleton'
import type {
  SettingsPreference4DateFormat,
  SettingsPreference4Props,
  SettingsPreference4WeekStart,
} from './types'

const dateFormats: readonly SettingsPreference4DateFormat[] = [
  'dateNumeric',
  'date',
  'dateLong',
]

const weekStarts: readonly SettingsPreference4WeekStart[] = ['sunday', 'monday']

/** The amount that shows the currency, and the one that shows every separator. */
const sampleAmounts = { large: 1_234_567.89, small: 150 } as const

/** The ids of the fields whose callback was not passed. */
const withoutCallback = <Id extends string>(
  callbacks: Readonly<Record<Id, unknown>>,
) => (Object.keys(callbacks) as Id[]).filter((id) => !callbacks[id])

/**
 * Money preferences of a finance app: the currency and how an amount is
 * written, then the day the financial month starts, the first day of the week
 * and how a date is written, each with a sample of the chosen value. Composes
 * `SettingsSection` and `SettingsFields`. It takes prepared data, calls the
 * handlers and never fetches, stores or reads the clock: the samples of the
 * calendar are written for `sampleDay`.
 */
export function SettingsPreference4({
  error,
  onRetry,
  pending,
  amountFormat,
  className,
  currencies,
  currency,
  dateFormat,
  labels: labelsProp,
  locale: localeProp,
  monthStartDay,
  onAmountFormatChange,
  onCurrencyChange,
  onDateFormatChange,
  onMonthStartDayChange,
  onWeekStartChange,
  sampleDay,
  weekStart,
}: Readonly<SettingsPreference4Props>) {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultSettingsPreference4Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsPreference4Skeleton />,
  })

  const amount = (value: number) =>
    formatAmountAs(value, amountFormat, { currency, locale })
  const moneySchema = {
    defaults: { amountFormat, currency },
    fields: [
      {
        control: 'select',
        description: labels.currencySample(amount(sampleAmounts.small)),
        id: 'currency',
        options: currencies,
        title: labels.currency,
      },
      {
        control: 'select',
        description: labels.amountFormatSample(amount(sampleAmounts.large)),
        id: 'amountFormat',
        options: amountFormats.map((format) => ({
          label: formatAmountAs(sampleAmounts.large, format, {
            locale,
            minimumFractionDigits: 2,
            style: 'decimal',
          }),
          value: format,
        })),
        title: labels.amountFormat,
      },
    ],
  } as const

  const startDay = clampMonthStartDay(monthStartDay)
  const day = parseCalendarDateKey(sampleDay)
  const month = day ? financialMonthOf(day, startDay) : null
  const weekFirst = day
    ? startOfWeek(day, weekStart === 'monday' ? 1 : 0)
    : null
  const calendarSchema = {
    defaults: { dateFormat, monthStartDay: String(startDay), weekStart },
    fields: [
      {
        control: 'select',
        description: month
          ? labels.monthStartDaySample(
              formatDate(month.start, 'monthLong', { locale }),
              formatDate(month.start, 'day', { locale }),
              formatDate(month.end, 'day', { locale }),
            )
          : '',
        id: 'monthStartDay',
        options: monthStartDays.map((value) => ({
          label: labels.monthStartDayOption(value),
          value: String(value),
        })),
        title: labels.monthStartDay,
      },
      {
        control: 'select',
        description: weekFirst
          ? labels.weekStartSample(
              formatDate(weekFirst, 'weekdayDay', { locale }),
              formatDate(addCalendarDays(weekFirst, 6), 'weekdayDay', {
                locale,
              }),
            )
          : '',
        id: 'weekStart',
        options: weekStarts.map((value) => ({
          label: labels.weekStartOption(value),
          value,
        })),
        title: labels.weekStart,
      },
      {
        control: 'select',
        description: day
          ? labels.dateFormatSample(formatDate(day, dateFormat, { locale }))
          : '',
        id: 'dateFormat',
        options: dateFormats.map((value) => ({
          label: labels.dateFormatOption(value),
          value,
        })),
        title: labels.dateFormat,
      },
    ],
  } as const

  return (
    <div className={cn('flex w-full flex-col gap-8', className)}>
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>{labels.moneyTitle}</SettingsSectionTitle>
          </SettingsSectionHeader>
        }
      >
        {loadState ?? (
          <SettingsFields
            disabled={withoutCallback({
              amountFormat: onAmountFormatChange,
              currency: onCurrencyChange,
            })}
            onValueChange={(next, { id }) => {
              if (id === 'currency') onCurrencyChange?.(next.currency)
              else onAmountFormatChange?.(next.amountFormat)
            }}
            schema={moneySchema}
            value={moneySchema.defaults}
          />
        )}
      </SettingsSection>
      {loadState ? null : (
        <SettingsSection
          header={
            <SettingsSectionHeader>
              <SettingsSectionTitle>
                {labels.calendarTitle}
              </SettingsSectionTitle>
            </SettingsSectionHeader>
          }
        >
          <SettingsFields
            disabled={withoutCallback({
              dateFormat: onDateFormatChange,
              monthStartDay: onMonthStartDayChange,
              weekStart: onWeekStartChange,
            })}
            onValueChange={(next, { id }) => {
              if (id === 'monthStartDay')
                onMonthStartDayChange?.(Number(next.monthStartDay))
              else if (id === 'weekStart') onWeekStartChange?.(next.weekStart)
              else onDateFormatChange?.(next.dateFormat)
            }}
            schema={calendarSchema}
            value={calendarSchema.defaults}
          />
        </SettingsSection>
      )}
    </div>
  )
}
