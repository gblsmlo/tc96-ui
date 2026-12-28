import { formatAmount } from '@tc96/core/helpers/format'
import { StatList } from '@tc96/patterns/widgets/shared/stat-list'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetTextClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import type { ReactElement } from 'react'
import { CampaignWidget1Skeleton } from './campaign-widget-1-skeleton'
import { defaultCampaignWidget1Labels } from './labels'
import type { CampaignWidget1Props } from './types'

/** Card with what one campaign brought and what it cost: a strip with the leads, the signed contracts and the conversion, over the amount spent, the cost per lead and the cost per signed contract. */
export function CampaignWidget1({
  currency = 'BRL',
  labels: labelsProp,
  locale = 'en-US',
  numbers = {},
  ...props
}: Readonly<CampaignWidget1Props>): ReactElement {
  const labels = { ...defaultCampaignWidget1Labels, ...labelsProp }
  const count = (value: number) =>
    formatAmount(value, { locale, style: 'decimal' })
  const percent = (value: number) =>
    formatAmount(value, { locale, maximumFractionDigits: 1, style: 'percent' })
  const money = (cents: number) =>
    formatAmount(cents / 100, { currency, locale, style: 'currency' })
  const statOf = (
    id: string,
    label: string,
    value: number | undefined,
    format: (value: number) => string,
  ) => (value === undefined ? [] : [{ id, label, value: format(value) }])

  const results = [
    ...statOf('leads', labels.leads, numbers.leads, count),
    ...statOf('contracts', labels.contracts, numbers.contracts, count),
    ...statOf('conversion', labels.conversion, numbers.conversion, percent),
  ]
  const costs = [
    ...statOf('spend', labels.spend, numbers.spendCents, money),
    ...statOf(
      'costPerLead',
      labels.costPerLead,
      numbers.costPerLeadCents,
      money,
    ),
    ...statOf(
      'costPerContract',
      labels.costPerContract,
      numbers.costPerContractCents,
      money,
    ),
  ]

  return (
    <Widget
      data-widget="campaign-numbers"
      {...props}
      density="compact"
      empty={results.length + costs.length === 0 ? labels.empty : undefined}
      labels={labels}
      skeleton={<CampaignWidget1Skeleton />}
      title={labels.title}
    >
      {results.length > 0 ? (
        <StatList align="center" stats={results} variant="muted" />
      ) : null}
      {costs.length > 0 ? (
        <dl className="grid gap-2">
          {costs.map(({ id, label, value }) => (
            <div
              className="flex items-baseline justify-between gap-3"
              data-stat={id}
              key={id}
            >
              <dt className={widgetTextClassName.label}>{label}</dt>
              <dd className="whitespace-nowrap font-medium text-sm tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
    </Widget>
  )
}
