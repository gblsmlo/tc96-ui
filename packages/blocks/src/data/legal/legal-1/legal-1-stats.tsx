'use client'

import { NewspaperIcon, WarningCircleIcon } from '@phosphor-icons/react'
import { Amount } from '@tc96/patterns/widgets/shared/amount'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetValueClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from '@tc96/primitives/alert'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { type RenderLink, renderAnchor } from '@tc96/primitives/render-anchor'
import { Skeleton } from '@tc96/primitives/skeleton'
import { cn } from '@tc96/utils'
import { cloneElement, type ReactElement, type ReactNode } from 'react'
import { legalPendingChoices } from '../shared/legal-options'
import { legalIcons } from '../shared/legal-parts-base'
import type { legal1Definition } from './legal-1-definition'

const legal1StatIds = ['total', ...legalPendingChoices] as const

export type Legal1StatId = (typeof legal1StatIds)[number]

export interface Legal1Stat {
  count: number
  /** Where the label leads: this list with the `pending` filter of the number in the query params, or the record itself when the number is one. */
  href?: string
}

/** The numbers above the lawsuits. One left out is not drawn, such as the publications of a member who cannot read them. */
export type Legal1Stats = Partial<Record<Legal1StatId, Legal1Stat>>

export interface Legal1StatsProps {
  /** Called by the retry button of the numbers; without it there is no button. */
  onStatsRetry?: () => void
  /** Builds the link of each number; defaults to a plain anchor, pass a router link to navigate without a reload. */
  renderLink?: RenderLink
  /** The numbers above the list, whatever its filters. Without them the list stands alone. */
  stats?: Legal1Stats
  /** Shows the error state of the numbers; `statsPending` wins over it. */
  statsError?: boolean
  /** Shows the numbers loading. */
  statsPending?: boolean
}

interface Legal1StatCardsProps extends Legal1StatsProps {
  /** The number whose records the list shows. */
  current: Legal1StatId | null
  locale?: string
  texts: (typeof legal1Definition)['texts']['stats']
}

const gridClassName =
  'grid gap-2 @xl/page-frame:grid-cols-2 @xl/page-frame:gap-4 @min-[70rem]/page-frame:grid-cols-4'

const statIcons = {
  hearings: legalIcons.date,
  overdue: legalIcons.fatalDate,
  publications: NewspaperIcon,
  total: legalIcons.case,
}

function statLink(
  element: ReactElement,
  label: string,
  current: boolean,
): ReactNode {
  const link = element as ReactElement<{
    'aria-current'?: 'true' | undefined
    className?: string
  }>
  return cloneElement(
    link,
    {
      'aria-current': current ? 'true' : undefined,
      className: cn(
        'rounded-sm underline decoration-current/30 underline-offset-4 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[current]:text-foreground aria-[current]:decoration-current',
        link.props.className,
      ),
    },
    label,
  )
}

export function Legal1StatCards({
  current,
  locale,
  onStatsRetry,
  renderLink = renderAnchor,
  stats = {},
  statsError,
  statsPending,
  texts,
}: Readonly<Legal1StatCardsProps>): ReactNode {
  if (statsPending)
    return (
      <output
        aria-busy="true"
        aria-label={texts.loading}
        className={gridClassName}
      >
        {legal1StatIds.map((id) => (
          <Skeleton className="h-17.5 rounded-2xl" key={id} />
        ))}
      </output>
    )
  if (statsError)
    return (
      <Alert variant="error">
        <WarningCircleIcon />
        <AlertTitle>{texts.errorTitle}</AlertTitle>
        <AlertDescription>{texts.errorDescription}</AlertDescription>
        {onStatsRetry ? (
          <AlertAction>
            <Button
              onClick={onStatsRetry}
              size="sm"
              type="button"
              variant="outline"
            >
              {texts.retry}
            </Button>
          </AlertAction>
        ) : null}
      </Alert>
    )
  return (
    <ul aria-label={texts.title} className={gridClassName}>
      {legal1StatIds.map((id) => {
        const stat = stats[id]
        if (!stat) return null
        const { count, href } = stat
        const label = texts.labels[id]
        const Icon = statIcons[id]
        return (
          <li className="min-w-0" key={id}>
            <Widget
              aria-label={label}
              className="h-full"
              data-stat={id}
              density="compact"
            >
              <div className="flex items-center justify-between gap-3">
                <Amount
                  className={cn(
                    widgetValueClassName.compact,
                    id === 'overdue' &&
                      count > 0 &&
                      'text-destructive-foreground',
                  )}
                  format={{ locale, style: 'decimal' }}
                  label={
                    href
                      ? statLink(renderLink(href), label, id === current)
                      : label
                  }
                  value={count}
                />
                <IconFrame shape="rounded">
                  <Icon />
                </IconFrame>
              </div>
            </Widget>
          </li>
        )
      })}
    </ul>
  )
}
