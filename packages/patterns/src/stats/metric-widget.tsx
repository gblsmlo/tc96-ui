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
  /** Inner space of the card and the gap between its rows. Defaults to `medium`, or to `compact` when `layout` is `row`. */
  density?: CardDensity
  /** How a numeric `value` reads. Defaults to US dollars; ignored when `value` is a node. */
  format?: AmountFormatOptions
  /** Title of the card; it names the region. Without it the value takes the first line, and the card needs an `aria-label`. */
  label?: ReactNode
  /** `column` puts the label over the value; `row` puts both on the first line, the value first (`2 Overdue tasks`), and the label drops below in a narrow card. Defaults to `column`. */
  layout?: 'column' | 'row'
  /** Colors a rise as bad and a fall as good, for a number that should go down. */
  lowerIsBetter?: boolean
  /** Size of the value: `sm` reads it at `text-2xl` instead of `text-4xl`. */
  size?: 'default' | 'sm'
  /** `inverted` renders the card in the dark palette of the theme. */
  tone?: 'default' | 'inverted'
  /** Rendered at the end of the first line, such as an `IconFrame`, a menu or a period toggle. */
  trailing?: ReactNode
  /** The main value. A number is formatted with `format`; any other node renders as it is. */
  value: number | ReactNode
}

function BesideAside({
  aside,
  children,
}: Readonly<Pick<MetricWidgetProps, 'aside' | 'children'>>): ReactNode {
  if (!aside) return children
  return (
    <div className="flex items-end justify-between gap-4">
      <div className="flex-1">{children}</div>
      <div
        className="flex w-1/2 min-w-0 max-w-40 justify-end"
        data-slot="metric-widget-aside"
      >
        {aside}
      </div>
    </div>
  )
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
  format,
  label,
  layout = 'column',
  density = layout === 'row' ? 'compact' : 'medium',
  lowerIsBetter = false,
  size = 'default',
  tone = 'default',
  trailing,
  trendLabels,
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
  const labelNode = label ? (
    <p
      className={cn(
        'truncate text-muted-foreground text-sm',
        layout === 'row' && 'flex-1 basis-16',
      )}
      id={titleId}
    >
      {label}
    </p>
  ) : null
  const line = (content: ReactNode) => (
    <div className="flex items-center justify-between gap-3">
      {content}
      {trailing}
    </div>
  )
  const card = (
    <WidgetShell
      aria-labelledby={label ? titleId : undefined}
      className={cn('shadow-xs', className)}
      data-layout={layout}
      data-size={size}
      data-tone={tone}
      data-widget="metric"
      density={density}
      {...props}
    >
      <CardPanel
        className={cn(
          'grid grid-cols-1 content-start',
          densityGapClassName[density],
        )}
      >
        {layout === 'row' ? (
          <div className="grid grid-cols-1 gap-3">
            {line(
              <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2">
                {valueNode}
                {labelNode}
              </div>,
            )}
            <BesideAside aside={aside}>{trendRow}</BesideAside>
          </div>
        ) : (
          <>
            {labelNode ? line(labelNode) : null}
            <BesideAside aside={aside}>
              <div className="grid grid-cols-1 gap-2">
                {labelNode ? valueNode : line(valueNode)}
                {trendRow}
              </div>
            </BesideAside>
          </>
        )}
        {children}
      </CardPanel>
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
