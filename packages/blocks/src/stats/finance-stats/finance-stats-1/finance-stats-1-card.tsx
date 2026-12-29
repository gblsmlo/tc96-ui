import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import { Amount } from '@tc96/patterns/widgets/shared/amount'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import {
  widgetTextClassName,
  widgetValueClassName,
} from '@tc96/patterns/widgets/shared/widget-scale'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { type ReactNode, useId } from 'react'

export function FinanceStats1Card({
  children,
  format,
  icon,
  id,
  label,
  value,
}: Readonly<{
  children: ReactNode
  format: AmountFormatOptions
  icon: ReactNode
  id: string
  label: ReactNode
  value: number
}>) {
  const labelId = useId()

  return (
    <Widget
      aria-labelledby={labelId}
      className="h-full"
      data-stat={id}
      density="compact"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="grid min-w-0 gap-1">
          <p className={widgetTextClassName.label} id={labelId}>
            {label}
          </p>
          <Amount
            className={widgetValueClassName.compact}
            format={format}
            value={value}
          />
        </div>
        <IconFrame shape="rounded">{icon}</IconFrame>
      </div>
      <div className="grid min-h-20 grid-cols-1 content-between gap-3">
        {children}
      </div>
    </Widget>
  )
}
