import {
  HourglassMediumIcon,
  NewspaperIcon,
  TrayIcon,
  WarningOctagonIcon,
} from '@phosphor-icons/react'
import { Grid, IconFrame, MetricWidget, Skeleton } from '@tc96/ui/web'
import type { ReactNode } from 'react'
import type { InboxSummary } from '../../api/inbox.ts'
import { trendLabels } from '../../texts/vocabulary.ts'

const indicators: {
  icon: ReactNode
  id: keyof InboxSummary['stats']
  label: string
}[] = [
  { icon: <TrayIcon aria-hidden="true" />, id: 'unread', label: 'Não lidas' },
  {
    icon: <WarningOctagonIcon aria-hidden="true" />,
    id: 'fatalDeadlines',
    label: 'Prazos fatais',
  },
  {
    icon: <HourglassMediumIcon aria-hidden="true" />,
    id: 'deadlinesAtRisk',
    label: 'Prazos em risco',
  },
  {
    icon: <NewspaperIcon aria-hidden="true" />,
    id: 'unreadPublications',
    label: 'Publicações não lidas',
  },
]

const countFormat = {
  locale: 'pt-BR',
  maximumFractionDigits: 0,
  style: 'decimal',
} as const

const trendFormat = {
  locale: 'pt-BR',
  maximumFractionDigits: 0,
  style: 'percent',
} as const

export function InboxIndicators({
  summary,
}: Readonly<{ summary: InboxSummary | undefined }>) {
  if (!summary)
    return (
      <output aria-busy="true" aria-label="Carregando indicadores">
        <Skeleton className="h-24 w-full" />
      </output>
    )

  return (
    <Grid
      className="list-none *:min-w-0 xl:grid-cols-4"
      columns={2}
      gap="4"
      render={<ul aria-label="Resumo" />}
    >
      {indicators.map(({ icon, id, label }) => {
        const { change, value } = summary.stats[id]
        return (
          <li key={id}>
            <MetricWidget
              change={change}
              changeFormat={trendFormat}
              changeLabel={`vs. ${summary.previousPeriod}`}
              className="h-full"
              compact
              format={countFormat}
              icon={<IconFrame shape="rounded">{icon}</IconFrame>}
              label={label}
              lowerIsBetter
              size="sm"
              trendLabels={trendLabels}
              value={value}
            />
          </li>
        )
      })}
    </Grid>
  )
}
