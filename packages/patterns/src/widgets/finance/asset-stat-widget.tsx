import { CardPanel } from '@tc96/primitives/card'
import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import { Amount } from '../shared/amount'
import {
  TrendIndicator,
  type TrendIndicatorLabels,
} from '../shared/trend-indicator'
import { WidgetShell } from '../shared/widget-shell'

/** Props of `AssetStatWidget`. */
export interface AssetStatWidgetProps extends Omit<
  ComponentProps<'div'>,
  'children' | 'title'
> {
  /**
   * Change of the value as a ratio (`0.0044`); the trend badge is hidden when
   * omitted.
   */
  change?: number
  /** Intl formatting options for the change. Defaults to a percentage. */
  changeFormat?: AmountFormatOptions
  /** Words screen readers hear before the change. Defaults to `Up`, `No change` and `Down`. */
  trendLabels?: TrendIndicatorLabels
  /** Intl formatting options for the value. */
  format?: AmountFormatOptions
  /** Icon or logo shown at the start of the card. */
  icon?: ReactNode
  /** Caption above the value. */
  label: ReactNode
  /** Asset name; names the card region together with the symbol. */
  name: ReactNode
  /** Ticker shown after the name. */
  symbol?: ReactNode
  /**
   * `inverted` renders the card with the dark palette of the theme. Defaults
   * to `default`.
   */
  tone?: 'default' | 'inverted'
  /** Current value of the asset. */
  value: number
}

/** Card with the current value of one asset and its recent change. */
export function AssetStatWidget({
  change,
  changeFormat,
  className,
  format,
  icon,
  label,
  name,
  symbol,
  tone = 'default',
  value,
  trendLabels,
  ...props
}: Readonly<AssetStatWidgetProps>): ReactElement {
  const titleId = useId()
  const card = (
    <WidgetShell
      density="medium"
      aria-labelledby={titleId}
      className={className}
      data-widget="asset-stat"
      data-tone={tone}
      {...props}
    >
      <CardPanel className="grid gap-5">
        <div className="flex items-center justify-between gap-3">
          {icon}
          {change === undefined ? null : (
            <TrendIndicator
              className="ms-auto"
              value={change}
              {...(changeFormat ? { format: changeFormat } : {})}
              {...(trendLabels ? { labels: trendLabels } : {})}
            />
          )}
        </div>
        <div className="grid gap-3">
          <h3 className="truncate font-semibold text-sm" id={titleId}>
            {name}
            {symbol ? (
              <>
                {' '}
                <span className="ms-1.5 font-normal text-muted-foreground text-sm">
                  {symbol}
                </span>
              </>
            ) : null}
          </h3>
          <div className="grid gap-1">
            <p className="text-muted-foreground text-sm">{label}</p>
            <Amount
              className="font-medium text-4xl leading-tight tracking-tight"
              dimFraction
              value={value}
              {...(format ? { format } : {})}
            />
          </div>
        </div>
      </CardPanel>
    </WidgetShell>
  )

  return tone === 'inverted' ? (
    <div className="dark contents" data-slot="asset-stat-widget-scope">
      {card}
    </div>
  ) : (
    card
  )
}
