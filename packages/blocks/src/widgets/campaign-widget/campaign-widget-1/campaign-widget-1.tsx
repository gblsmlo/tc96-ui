import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { StatList } from '@tc96/patterns/widgets/shared/stat-list'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { IconFrame } from '@tc96/primitives/icon-frame'
import type { ReactElement } from 'react'
import { campaignFiguresOf } from '../shared/campaign-figures'
import { campaignFigureIcons } from '../shared/icons'
import { defaultCampaignNumbersLabels } from '../shared/labels'
import { CampaignWidget1Skeleton } from './campaign-widget-1-skeleton'
import type { CampaignWidget1Props } from './types'

/** Card with what one campaign brought and what it cost: a strip with the leads, the signed contracts and the conversion, over one row with an icon for the amount spent, the cost per lead and the cost per signed contract. */
export function CampaignWidget1({
  currency = 'BRL',
  labels: labelsProp,
  locale: localeProp,
  numbers = {},
  ...props
}: Readonly<CampaignWidget1Props>): ReactElement {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultCampaignNumbersLabels, ...labelsProp }
  const { costs, results } = campaignFiguresOf(numbers, {
    currency,
    labels,
    locale,
  })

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
        <dl className="grid divide-y divide-dashed">
          {costs.map(({ id, label, value }) => {
            const Icon = campaignFigureIcons[id]
            return (
              <div
                className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                key={id}
              >
                <dt className="flex min-w-0 flex-1 items-center gap-3 text-sm">
                  <IconFrame shape="rounded" size="xs">
                    <Icon />
                  </IconFrame>
                  <span className="min-w-0 truncate">{label}</span>
                </dt>
                <dd className="font-medium text-sm tabular-nums">{value}</dd>
              </div>
            )
          })}
        </dl>
      ) : null}
    </Widget>
  )
}
