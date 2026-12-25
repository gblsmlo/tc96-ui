'use client'

import type { ReactElement } from 'react'
import { ShareBar } from '../shared/share-bar'
import { WidgetFrame } from '@tc96/patterns/widgets/shared/widget-frame'
import { FinanceWidget4Skeleton } from './finance-widget-4-skeleton'
import { defaultFinanceWidget4Labels } from './labels'
import type { FinanceWidget4Props } from './types'

/** Card with a share bar by segment and room for a list below it. */
export function FinanceWidget4({
  action,
  changeFormat,
  children,
  className,
  endLabel,
  error,
  labels: labelsProp,
  locale,
  onRetry,
  pending,
  segments,
  startLabel,
  title,
  ...props
}: Readonly<FinanceWidget4Props>): ReactElement {
  const labels = { ...defaultFinanceWidget4Labels, ...labelsProp }

  return (
    <WidgetFrame
      action={action}
      empty={segments.length ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<FinanceWidget4Skeleton />}
      title={title}
      className={className}
      data-widget="market-share"
      {...props}
    >
      <div className="grid gap-2">
        <ShareBar
          segments={segments}
          {...(changeFormat ? { changeFormat } : {})}
          {...(labels.trend ? { trendLabels: labels.trend } : {})}
          {...(locale ? { locale } : {})}
        />
        {startLabel || endLabel ? (
          <div className="flex justify-between gap-3 text-muted-foreground text-xs">
            <span>{startLabel}</span>
            <span>{endLabel}</span>
          </div>
        ) : null}
      </div>
      {children}
    </WidgetFrame>
  )
}
