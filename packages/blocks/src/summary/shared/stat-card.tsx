import { CaretRightIcon } from '@phosphor-icons/react'
import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import { Amount } from '@tc96/patterns/widgets/shared/amount'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import {
  widgetTextClassName,
  widgetValueClassName,
} from '@tc96/patterns/widgets/shared/widget-scale'
import { Button } from '@tc96/primitives/button'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { type ReactNode, useId } from 'react'

export function StatCard({
  caption,
  children,
  format,
  icon,
  id,
  label,
  noValue,
  value,
}: Readonly<{
  caption?: ReactNode
  children: ReactNode
  format: AmountFormatOptions
  icon: ReactNode
  id: string
  label: ReactNode
  noValue?: ReactNode
  value: number | null
}>) {
  const labelId = useId()

  return (
    <li className="min-w-0">
      <Widget
        aria-labelledby={labelId}
        className="h-full"
        data-stat={id}
        density="compact"
      >
        <Collapsible className="flex gap-1" expandedFrom="lg">
          {children ? (
            <CollapsibleTrigger
              aria-labelledby={labelId}
              className="group/trigger -ms-2 -mt-1.5"
              render={<Button size="icon-sm" variant="ghost" />}
            >
              <CaretRightIcon
                aria-hidden="true"
                className="transition-transform group-data-panel-open/trigger:rotate-90"
              />
            </CollapsibleTrigger>
          ) : null}
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div className="grid min-w-0 gap-1">
                <p className={widgetTextClassName.label} id={labelId}>
                  {label}
                </p>
                {value === null ? (
                  <span className={widgetValueClassName.compact}>
                    {noValue}
                  </span>
                ) : (
                  <Amount
                    className={widgetValueClassName.compact}
                    format={format}
                    value={value}
                  />
                )}
              </div>
              <IconFrame shape="rounded">{icon}</IconFrame>
            </div>
            {caption ? <div className="pt-3">{caption}</div> : null}
            {children ? (
              <CollapsiblePanel>
                <div className="pt-3">{children}</div>
              </CollapsiblePanel>
            ) : null}
          </div>
        </Collapsible>
      </Widget>
    </li>
  )
}
