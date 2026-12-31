import { useLocaleTag } from '@tc96/primitives/lib/locale'
import {
  type AmountFormatOptions,
  splitAmountAtDecimal,
} from '@tc96/core/helpers/format'
import type { CardDensity } from '@tc96/primitives/card'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { widgetTextClassName, widgetValueClassName } from './widget-scale'

/** Props of `Amount`. */
export interface AmountProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** Draws the number as the main value of a widget of this density. Without it the number takes the size of the text around it. */
  density?: CardDensity
  /**
   * Dims the decimal separator, the fraction digits and the suffixes. Defaults
   * to `false`.
   */
  dimFraction?: boolean
  /**
   * Intl formatting options for the number; plain decimal formatting when
   * omitted.
   */
  format?: AmountFormatOptions
  /** Extra information on the same line, after the number; it wraps below when there is no room. */
  label?: ReactNode
  /** Number to render. */
  value: number
}

/** Renders a number with tabular digits, optionally dimming its fraction and with a label beside it. */
export function Amount({
  className,
  density,
  dimFraction = false,
  format,
  label,
  value,
  ...props
}: Readonly<AmountProps>): ReactElement {
  const locale = useLocaleTag()
  const { fraction, integer } = splitAmountAtDecimal(value, {
    locale,
    ...format,
  })

  const amount = (
    <span
      className={cn(
        'tabular-nums',
        density && widgetValueClassName[density],
        className,
      )}
      data-density={density}
      data-slot="amount"
      {...props}
    >
      {integer}
      {fraction ? (
        <span className={dimFraction ? 'text-muted-foreground' : undefined}>
          {fraction}
        </span>
      ) : null}
    </span>
  )

  if (label === undefined || label === null) return amount

  return (
    <span
      className="flex min-w-0 flex-wrap items-baseline gap-x-2"
      data-slot="amount-group"
    >
      {amount}
      <span className={widgetTextClassName.label} data-slot="amount-label">
        {label}
      </span>
    </span>
  )
}
