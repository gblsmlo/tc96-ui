import { CardAction, CardHeader, CardTitle } from '@tc96/primitives/card'
import type { ReactElement, ReactNode } from 'react'

/** Title row of a widget card, with an optional action on the end. */
export function WidgetHeader({
  action,
  title,
  titleId,
}: Readonly<{
  /** Control shown at the end of the header. */
  action?: ReactNode
  /** Heading text. */
  title: ReactNode
  /** `id` of the heading, for the card `aria-labelledby`. */
  titleId: string
}>): ReactElement {
  return (
    <CardHeader className="grid-rows-1 items-center p-5">
      <CardTitle className="font-semibold text-base" id={titleId}>
        {title}
      </CardTitle>
      {action ? (
        <CardAction className="row-span-1 self-center">{action}</CardAction>
      ) : null}
    </CardHeader>
  )
}
