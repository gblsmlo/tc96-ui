import { type CardDensity, CardPanel } from '@tc96/primitives/card'
import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import { Amount } from '../widgets/shared/amount'
import {
  TrendIndicator,
  type TrendIndicatorLabels,
} from '../widgets/shared/trend-indicator'
import { WidgetShell } from '../widgets/shared/widget-shell'
import { densityGapClassName } from './density'

const valueClassName = 'font-medium leading-tight tracking-tight'

const valueSizeClassName = {
  default: 'text-4xl',
  sm: 'text-2xl',
} as const

export interface MetricWidgetProps extends Omit<
  ComponentProps<'div'>,
  'children' | 'title'
> {
  /** Second slot of the body, beside the value and the trend, such as a small chart. It takes up to half of the card. */
  aside?: ReactNode
  /** The trend as a ratio (`0.201` reads 20.10%); adds a `TrendIndicator`. */
  change?: number
  /** How the trend reads. Defaults to a percent. */
  changeFormat?: AmountFormatOptions
  /** Words screen readers hear before the change. Defaults to `Up`, `No change` and `Down`. */
  trendLabels?: TrendIndicatorLabels
  /** Rendered after the trend on the same row, such as a period or a status `Badge`. */
  changeLabel?: ReactNode
  /** Content below the value, such as a sparkline, a meter or a breakdown. */
  children?: ReactNode
  /** Dense layout for rows of cards: the value and the label share the first line (`2 Prazos fatais`; the label drops below in a narrow card), with the icon at its end and the trend below, in a tighter panel. It does not change the value size; use `size` for that. */
  compact?: boolean
  /** Inner space of the card and the gap between its rows. Defaults to `medium`, or to `compact` when `compact` is set. */
  density?: CardDensity
  /** How a numeric `value` reads. Defaults to US dollars; ignored when `value` is a node. */
  format?: AmountFormatOptions
  /** Rendered at the end of the header, such as an `IconFrame` or a period toggle. */
  icon?: ReactNode
  /** Title of the card; it names the region. Without it the value takes the first line, and the card needs an `aria-label`. */
  label?: ReactNode
  /** Colors a rise as bad and a fall as good, for a number that should go down. */
  lowerIsBetter?: boolean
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
  aside,
  change,
  changeFormat,
  changeLabel,
  children,
  className,
  compact = false,
  density = compact ? 'compact' : 'medium',
  format,
  icon,
  label,
  lowerIsBetter = false,
  size = 'default',
  tone = 'default',
  value,
  trendLabels,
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
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-muted-foreground text-sm">
        {change === undefined ? null : (
          <TrendIndicator
            lowerIsBetter={lowerIsBetter}
            value={change}
            {...(changeFormat ? { format: changeFormat } : {})}
            {...(trendLabels ? { labels: trendLabels } : {})}
          />
        )}
        {changeLabel}
      </div>
    )
  const besideAside = (content: ReactNode) =>
    aside ? (
      <div className="flex items-end justify-between gap-4">
        <div className="flex-1">{content}</div>
        <div
          className="flex w-1/2 min-w-0 max-w-40 justify-end"
          data-slot="metric-widget-aside"
        >
          {aside}
        </div>
      </div>
    ) : (
      content
    )
  const card = (
    <WidgetShell
      density={density}
      aria-labelledby={label ? titleId : undefined}
      className={cn('shadow-xs', className)}
      data-compact={compact ? '' : undefined}
      data-size={size}
      data-tone={tone}
      data-widget="metric"
      {...props}
    >
      {compact ? (
        <CardPanel
          className={cn(
            'grid grid-cols-1 content-start',
            densityGapClassName[density],
          )}
        >
          <div className="grid grid-cols-1 gap-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2">
                {valueNode}
                {label ? (
                  <p
                    className="flex-1 basis-16 truncate text-muted-foreground text-sm"
                    id={titleId}
                  >
                    {label}
                  </p>
                ) : null}
              </div>
              {icon}
            </div>
            {besideAside(trendRow)}
          </div>
          {children}
        </CardPanel>
      ) : (
        <CardPanel
          className={cn(
            'grid grid-cols-1 content-start',
            densityGapClassName[density],
          )}
        >
          {label ? (
            <div className="flex items-center justify-between gap-3">
              <p
                className="truncate text-muted-foreground text-sm"
                id={titleId}
              >
                {label}
              </p>
              {icon}
            </div>
          ) : null}
          {besideAside(
            <div className="grid grid-cols-1 gap-2">
              {label ? (
                valueNode
              ) : (
                <div className="flex items-center justify-between gap-3">
                  {valueNode}
                  {icon}
                </div>
              )}
              {trendRow}
            </div>,
          )}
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
