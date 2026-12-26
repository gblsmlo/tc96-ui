import { CardAction, CardHeader, CardTitle } from '@tc96/primitives/card'
import type { ReactElement, ReactNode } from 'react'
import { widgetTextClassName } from './widget-scale'

/** Title row of a widget card, with optional controls on the end. */
export function WidgetHeader({
  action,
  title,
  titleId,
}: Readonly<{
  /** Controls shown at the end of the header. */
  action?: ReactNode
  /** Heading text. */
  title: ReactNode
  /** `id` of the heading, for the card `aria-labelledby`. */
  titleId: string
}>): ReactElement {
  return (
    <CardHeader className="grid-rows-1 items-center">
      <CardTitle className={widgetTextClassName.title} id={titleId}>
        {title}
      </CardTitle>
      {action ? (
        <CardAction className="row-span-1 self-center">{action}</CardAction>
      ) : null}
    </CardHeader>
  )
}
