import {
  CardAction,
  type CardDensity,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@tc96/primitives/card'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'
import { widgetTitleClassName } from './widget-scale'

/** Title row of a widget card, with optional controls on the end. */
export function WidgetHeader({
  action,
  density,
  description,
  title,
  titleId,
}: Readonly<{
  /** Controls shown at the end of the header. */
  action?: ReactNode
  /** Density of the card, which sets the size of the title. */
  density: CardDensity
  /** Muted text under the title. */
  description?: ReactNode
  /** Heading text. */
  title: ReactNode
  /** `id` of the heading, for the card `aria-labelledby`. */
  titleId: string
}>): ReactElement {
  return (
    <CardHeader
      className={description ? undefined : 'grid-rows-1 items-center'}
    >
      <CardTitle className={widgetTitleClassName[density]} id={titleId}>
        {title}
      </CardTitle>
      {description ? <CardDescription>{description}</CardDescription> : null}
      {action ? (
        <CardAction className={cn('self-center', !description && 'row-span-1')}>
          {action}
        </CardAction>
      ) : null}
    </CardHeader>
  )
}
