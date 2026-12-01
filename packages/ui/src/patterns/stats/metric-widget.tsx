import { CardPanel } from '@tc96/ui/card'
import type { AmountFormatOptions } from '@tc96/ui/helpers/format'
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

export interface MetricWidgetProps
  extends Omit<ComponentProps<'div'>, 'children' | 'title'> {
  change?: number
  changeFormat?: AmountFormatOptions
  changeLabel?: ReactNode
  children?: ReactNode
  format?: AmountFormatOptions
  icon?: ReactNode
  label: ReactNode
  size?: 'default' | 'sm'
  tone?: 'default' | 'inverted'
  value: number | ReactNode
}

export function MetricWidget({
  change,
  changeFormat,
  changeLabel,
  children,
  className,
  format,
  icon,
  label,
  size = 'default',
  tone = 'default',
  value,
  ...props
}: Readonly<MetricWidgetProps>): ReactElement {
  const titleId = useId()
  const card = (
    <WidgetShell
      aria-labelledby={titleId}
      className={className}
      data-size={size}
      data-tone={tone}
      data-widget="metric"
      {...props}
    >
      <CardPanel className="grid gap-4 p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="truncate text-muted-foreground text-sm" id={titleId}>
            {label}
          </h3>
          {icon}
        </div>
        <div className="grid gap-2">
          {typeof value === 'number' ? (
            <Amount
              className={cn(valueClassName, valueSizeClassName[size])}
              dimFraction
              value={value}
              {...(format ? { format } : {})}
            />
          ) : (
            <span
              className={cn(
                valueClassName,
                valueSizeClassName[size],
                'tabular-nums',
              )}
            >
              {value}
            </span>
          )}
          {change === undefined && !changeLabel ? null : (
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              {change === undefined ? null : (
                <TrendIndicator
                  value={change}
                  {...(changeFormat ? { format: changeFormat } : {})}
                />
              )}
              {changeLabel}
            </div>
          )}
        </div>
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
