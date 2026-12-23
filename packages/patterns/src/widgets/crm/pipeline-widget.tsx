'use client'

import { CardPanel } from '@tc96/primitives/card'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import { Amount } from '../shared/amount'
import {
  ExpandableList,
  type WidgetExpandProps,
} from '../shared/expandable-list'
import { WidgetHeader } from '../shared/widget-header'
import { WidgetPeriodToggle } from '../shared/widget-period-toggle'
import { WidgetShell } from '../shared/widget-shell'
import type { WidgetPeriodOption } from '../types'

/** One stage of the sales funnel. */
export interface PipelineStage {
  /** Bar color. Defaults to a chart color picked by position. */
  color?: string
  /** Number of deals in the stage. */
  count: number
  /** Stable key of the stage. */
  id: string
  /** Stage name. */
  label: ReactNode
  /** Total amount in the stage; negatives count as zero in the bars. */
  value: number
}

/** Props of `PipelineWidget`. */
export interface PipelineWidgetProps<
  TPeriod extends string = string,
> extends Omit<ComponentProps<'div'>, 'children' | 'title'> {
  /**
   * Control shown at the end of the header; replaced by the period toggle when
   * `periods` has items.
   */
  action?: ReactNode
  /**
   * Formats the deal count of a stage; receives the count. Defaults to the
   * bare number.
   */
  countLabel?: (count: number) => ReactNode
  /** Collapse settings of the stage list. */
  expand?: WidgetExpandProps
  /** Intl formatting options for the amounts. */
  format?: AmountFormatOptions
  /**
   * Accessible name of the list. Defaults to the title when it is a string,
   * else `Stages`.
   */
  listLabel?: string
  /** Called with the chosen period. */
  onPeriodChange?: (period: TPeriod) => void
  /** Active period. */
  period?: TPeriod
  /** Accessible name of the period toggle. */
  periodLabel?: string
  /** Periods offered in the header toggle. */
  periods?: readonly WidgetPeriodOption<TPeriod>[]
  /** Stages in funnel order. */
  stages: readonly PipelineStage[]
  /** Card heading; also names the card region. */
  title: ReactNode
  /** Caption under the total. Defaults to `Pipeline total`. */
  totalLabel?: ReactNode
}

function stageColor(stage: PipelineStage, index: number) {
  return stage.color ?? `var(--chart-${(index % 5) + 1})`
}

/** Card with the funnel total and one bar per stage. */
export function PipelineWidget<TPeriod extends string = string>({
  action,
  className,
  countLabel = (count) => `${count}`,
  expand,
  format,
  listLabel,
  onPeriodChange,
  period,
  periodLabel,
  periods,
  stages,
  title,
  totalLabel = 'Pipeline total',
  ...props
}: Readonly<PipelineWidgetProps<TPeriod>>): ReactElement {
  const titleId = useId()
  const total = stages.reduce((sum, stage) => sum + Math.max(0, stage.value), 0)
  const peak = stages.reduce((max, stage) => Math.max(max, stage.value), 0)
  const headerAction = periods?.length ? (
    <WidgetPeriodToggle
      options={periods}
      {...(period === undefined ? {} : { value: period })}
      {...(onPeriodChange ? { onValueChange: onPeriodChange } : {})}
      {...(periodLabel ? { 'aria-label': periodLabel } : {})}
    />
  ) : (
    action
  )

  return (
    <WidgetShell
      density="medium"
      aria-labelledby={titleId}
      className={className}
      data-widget="pipeline"
      {...props}
    >
      <WidgetHeader action={headerAction} title={title} titleId={titleId} />
      <CardPanel className="grid gap-5">
        <div className="grid gap-1">
          <Amount
            className="font-medium text-4xl leading-tight tracking-tight"
            dimFraction
            value={total}
            {...(format ? { format } : {})}
          />
          <p className="text-muted-foreground text-sm">{totalLabel}</p>
        </div>
        <ExpandableList items={stages} {...expand}>
          {(shown) => (
            <ol
              aria-label={
                listLabel ?? (typeof title === 'string' ? title : 'Stages')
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
                          {countLabel(stage.count)}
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
      </CardPanel>
    </WidgetShell>
  )
}
