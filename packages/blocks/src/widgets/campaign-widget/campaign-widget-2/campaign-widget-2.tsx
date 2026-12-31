import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { RecordGroupMetric } from '@tc96/patterns/record-group/composition/record-group-metric/record-group-metric'
import { RecordGroupMetrics } from '@tc96/patterns/record-group/composition/record-group-metrics/record-group-metrics'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import type { ReactElement } from 'react'
import { campaignFiguresOf } from '../shared/campaign-figures'
import { campaignFigureIcons } from '../shared/icons'
import { defaultCampaignNumbersLabels } from '../shared/labels'
import { CampaignWidget2Skeleton } from './campaign-widget-2-skeleton'
import type { CampaignWidget2Props } from './types'

/** Card with what one campaign brought and what it cost, one tile with an icon per number and two tiles per row: leads, signed contracts, conversion, amount spent, cost per lead and cost per signed contract. */
export function CampaignWidget2({
  currency = 'BRL',
  labels: labelsProp,
  locale: localeProp,
  numbers = {},
  ...props
}: Readonly<CampaignWidget2Props>): ReactElement {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultCampaignNumbersLabels, ...labelsProp }
  const { costs, results } = campaignFiguresOf(numbers, {
    currency,
    labels,
    locale,
  })
  const figures = [...results, ...costs]

  return (
    <Widget
      data-widget="campaign-number-cards"
      {...props}
      density="compact"
      empty={figures.length === 0 ? labels.empty : undefined}
      labels={labels}
      skeleton={<CampaignWidget2Skeleton />}
      title={labels.title}
    >
      <RecordGroupMetrics>
        {figures.map(({ id, label, value }) => (
          <RecordGroupMetric
            icon={campaignFigureIcons[id]}
            key={id}
            label={label}
            value={value}
          />
        ))}
      </RecordGroupMetrics>
    </Widget>
  )
}
