import { CardPanel } from '@tc96/primitives/card'
import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import { Amount } from '../widgets/shared/amount'
import { TrendIndicator } from '../widgets/shared/trend-indicator'
import { WidgetShell } from '../widgets/shared/widget-shell'

const valueClassName = 'font-medium leading-tight tracking-tight'

const valueSizeClassName = {
  default: 'text-4xl',
  sm: 'text-2xl',
} as const

export interface MetricWidgetProps extends Omit<
  ComponentProps<'div'>,
  'children' | 'title'
> {
  /** The trend as a ratio (`0.201` reads 20.10%); adds a `TrendIndicator`. */
  change?: number
  /** How the trend reads. Defaults to a percent. */
  changeFormat?: AmountFormatOptions
  /** Rendered after the trend on the same row, such as a period or a status `Badge`. */
  changeLabel?: ReactNode
  /** Content below the value, such as a sparkline, a meter or a breakdown. */
  children?: ReactNode
  /** Dense layout for rows of cards: the value and the label share the first line (`2 Prazos fatais`), with the icon at its end and the trend below, in a tighter panel. It does not change the value size; use `size` for that. */
  compact?: boolean
  /** How a numeric `value` reads. Defaults to US dollars; ignored when `value` is a node. */
  format?: AmountFormatOptions
  /** Rendered at the end of the header, such as an `IconFrame` or a period toggle. */
  icon?: ReactNode
  /** Title of the card; it names the region. */
  label: ReactNode
  /** Size of the value: `sm` reads it at `text-2xl` instead of `text-4xl`. */
  size?: 'default' | 'sm'
  /** `inverted` renders the card in the dark palette of the theme. */
  tone?: 'default' | 'inverted'
  /** The main value. A number is formatted with `format`; any other node renders as it is. */
  value: number | ReactNode
}

/**
 * A stat card: a label, a value, an optional trend and room below for whatever sharpens the number. It is a `region` named by its label. The consumer passes the value already aggregated; the card never fetches or stores anything.
 */
export function MetricWidget({
  change,
  changeFormat,
  changeLabel,
  children,
  className,
  compact = false,
  format,
  icon,
  label,
  size = 'default',
  tone = 'default',
  value,
  ...props
}: Readonly<MetricWidgetProps>): ReactElement {
  const titleId = useId()
  const valueNode =
    typeof value === 'number' ? (
      <Amount
        className={cn(valueClassName, valueSizeClassName[size])}
        dimFraction
        value={value}
        {...(format ? { format } : {})}
      />
    ) : (
      <span
        className={cn(valueClassName, valueSizeClassName[size], 'tabular-nums')}
      >
        {value}
      </span>
    )
  const trendRow =
    change === undefined && !changeLabel ? null : (
      <div className="flex items-center gap-2 text-muted-foreground text-sm">
        {change === undefined ? null : (
          <TrendIndicator
            value={change}
            {...(changeFormat ? { format: changeFormat } : {})}
          />
        )}
        {changeLabel}
      </div>
    )
  const card = (
    <WidgetShell
      density={compact ? 'compact' : 'medium'}
      aria-labelledby={titleId}
      className={className}
      data-compact={compact ? '' : undefined}
      data-size={size}
      data-tone={tone}
      data-widget="metric"
      {...props}
    >
      {compact ? (
        <CardPanel className="grid content-start gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-baseline gap-2">
              {valueNode}
              <p
                className="truncate text-muted-foreground text-sm"
                id={titleId}
              >
                {label}
              </p>
            </div>
            {icon}
          </div>
          {trendRow}
          {children}
        </CardPanel>
      ) : (
        <CardPanel className="grid content-start gap-4">
          <div className="flex items-center justify-between gap-3">
            <p className="truncate text-muted-foreground text-sm" id={titleId}>
              {label}
            </p>
            {icon}
          </div>
          <div className="grid gap-2">
            {valueNode}
            {trendRow}
          </div>
          {children}
        </CardPanel>
      )}
    </WidgetShell>
  )

  return tone === 'inverted' ? (
    <div className="dark contents" data-slot="metric-widget-scope">
      {card}
    </div>
  ) : (
    card
  )
}
