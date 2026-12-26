'use client'

import { formatAmount } from '@tc96/core/helpers/format'
import type { ReactElement } from 'react'
import { Amount } from '@tc96/patterns/widgets/shared/amount'
import { ExpandableList } from '../../shared/expandable-list'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetValueClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import { CrmWidget4Skeleton } from './crm-widget-4-skeleton'
import { defaultCrmWidget4Labels } from './labels'
import type { CrmWidget4Props, PipelineStage } from './types'

function stageColor(stage: PipelineStage, index: number) {
  return stage.color ?? `var(--chart-${(index % 5) + 1})`
}

/** Card with the funnel total and one bar per stage. */
export function CrmWidget4({
  action,
  className,
  error,
  expand,
  format,
  labels: labelsProp,
  onRetry,
  pending,
  stages,
  title,
  ...props
}: Readonly<CrmWidget4Props>): ReactElement {
  const labels = { ...defaultCrmWidget4Labels, ...labelsProp }
  const total = stages.reduce((sum, stage) => sum + Math.max(0, stage.value), 0)
  const peak = stages.reduce((max, stage) => Math.max(max, stage.value), 0)

  return (
    <Widget
      action={action}
      empty={stages.length ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<CrmWidget4Skeleton />}
      title={title}
      className={className}
      data-widget="pipeline"
      {...props}
    >
      <div className="grid gap-1">
        <Amount
          className={widgetValueClassName.comfortable}
          dimFraction
          value={total}
          {...(format ? { format } : {})}
        />
        <p className="text-muted-foreground text-sm">{labels.total}</p>
      </div>
      <ExpandableList items={stages} {...expand}>
        {(shown) => (
          <ol
            aria-label={
              labels.list ?? (typeof title === 'string' ? title : 'Stages')
            }
            className="grid gap-4"
            data-slot="pipeline-stages"
          >
            {shown.map((stage, index) => {
              const share = total ? Math.max(0, stage.value) / total : 0
              const width = peak ? (Math.max(0, stage.value) / peak) * 100 : 0
              return (
                <li
                  className="grid gap-2"
                  data-slot="pipeline-stage"
                  key={stage.id}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="flex min-w-0 items-baseline gap-1.5">
                      <span className="truncate text-sm">{stage.label}</span>
                      <span className="text-muted-foreground text-xs tabular-nums">
                        {labels.count(stage.count)}
                      </span>
                    </span>
                    <span className="shrink-0 font-medium text-sm tabular-nums">
                      {formatAmount(stage.value, format)}
                    </span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="h-2 overflow-hidden rounded-full bg-muted"
                  >
                    <div
                      className="h-full rounded-full transition-[width] duration-slow"
                      style={{
                        backgroundColor: stageColor(stage, index),
                        width: `${width}%`,
                      }}
                    />
                  </div>
                  <span className="sr-only">
                    {formatAmount(share, {
                      style: 'percent',
                      ...(format?.locale ? { locale: format.locale } : {}),
                    })}
                  </span>
                </li>
              )
            })}
          </ol>
        )}
      </ExpandableList>
    </Widget>
  )
}
