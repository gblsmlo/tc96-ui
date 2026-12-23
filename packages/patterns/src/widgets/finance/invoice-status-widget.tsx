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
import { WidgetShell } from '../shared/widget-shell'
import type { WidgetTone } from '../types'
import { ShareBar } from './market-share-widget'

/** One invoice status with its total. */
export interface InvoiceStatus {
  /** Number of invoices in the status. */
  count?: number
  /** Stable key of the status. */
  id: string
  /** Status name. */
  label: string
  /** Color of the status in the bar and in the list. */
  tone: WidgetTone
  /** Total amount of the invoices in the status. */
  value: number
}

/** Props of `InvoiceStatusWidget`. */
export interface InvoiceStatusWidgetProps extends Omit<
  ComponentProps<'div'>,
  'children' | 'title'
> {
  /** Control shown at the end of the header, such as a link or a menu. */
  action?: ReactNode
  /**
   * Formats the invoice count of a status; receives the count. Defaults to the
   * bare number.
   */
  countLabel?: (count: number) => ReactNode
  /** Collapse settings of the status list. */
  expand?: WidgetExpandProps
  /** Intl formatting options for the amounts. */
  format?: AmountFormatOptions
  /** Locale used for the share announced to screen readers. */
  locale?: string
  /** Statuses in display order. */
  statuses: readonly InvoiceStatus[]
  /** Card heading; also names the card region. */
  title: ReactNode
  /** Caption above the total. Defaults to `Total outstanding`. */
  totalLabel?: ReactNode
}

const toneColors: Record<WidgetTone, string> = {
  destructive: 'var(--destructive)',
  info: 'var(--info)',
  success: 'var(--success)',
  warning: 'var(--warning)',
}

/** Card with the open invoice total split by status. */
export function InvoiceStatusWidget({
  action,
  className,
  countLabel,
  expand,
  format,
  locale,
  statuses,
  title,
  totalLabel = 'Total outstanding',
  ...props
}: Readonly<InvoiceStatusWidgetProps>): ReactElement {
  const titleId = useId()
  const total = statuses.reduce((sum, status) => sum + status.value, 0)

  return (
    <WidgetShell
      density="medium"
      aria-labelledby={titleId}
      className={className}
      data-widget="invoice-status"
      {...props}
    >
      <WidgetHeader action={action} title={title} titleId={titleId} />
      <CardPanel className="grid gap-5">
        <div className="grid gap-1">
          <p className="text-muted-foreground text-sm">{totalLabel}</p>
          <Amount
            className="font-medium text-4xl leading-tight tracking-tight"
            dimFraction
            value={total}
            {...(format ? { format } : {})}
          />
        </div>
        <ShareBar
          segments={statuses.map((status) => ({
            color: toneColors[status.tone],
            id: status.id,
            label: status.label,
            value: status.value,
          }))}
          {...(locale ? { locale } : {})}
        />
        <ExpandableList items={statuses} {...expand}>
          {(shown) => (
            <ul className="grid gap-3" data-slot="invoice-status-list">
              {shown.map((status) => (
                <li
                  className="flex min-w-0 items-center gap-3"
                  data-slot="invoice-status-item"
                  data-tone={status.tone}
                  key={status.id}
                >
                  <span
                    aria-hidden="true"
                    className="size-2 shrink-0 rounded-full"
                    style={{ backgroundColor: toneColors[status.tone] }}
                  />
                  <span className="min-w-0 flex-1 truncate text-sm">
                    {status.label}
                    {status.count === undefined ? null : (
                      <span className="ms-2 text-muted-foreground text-xs tabular-nums">
                        {countLabel ? countLabel(status.count) : status.count}
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 font-medium tabular-nums">
                    {formatAmount(status.value, format)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </ExpandableList>
      </CardPanel>
    </WidgetShell>
  )
}
