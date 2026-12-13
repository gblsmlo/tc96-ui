import {
  type AmountFormatOptions,
  splitAmountAtDecimal,
} from '@tc96/core/helpers/format'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement } from 'react'

/** Props of `Amount`. */
export interface AmountProps extends Omit<ComponentProps<'span'>, 'children'> {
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
  /** Number to render. */
  value: number
}

/** Renders a number with tabular digits, optionally dimming its fraction. */
export function Amount({
  className,
  dimFraction = false,
  format,
  value,
  ...props
}: Readonly<AmountProps>): ReactElement {
  const { fraction, integer } = splitAmountAtDecimal(value, format)

  return (
    <span
      className={cn('tabular-nums', className)}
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
}
