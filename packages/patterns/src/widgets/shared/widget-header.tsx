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

/** Title, a control in the middle and the actions on the end. In a narrow widget the actions take a row of their own. */
export function WidgetCenteredRow({
  action,
  center,
  children,
  menu,
}: Readonly<{
  /** Controls on the end; they share the row evenly while it is their own. */
  action?: ReactNode
  /** Control in the middle. */
  center: ReactNode
  /** Title, with its description. */
  children: ReactNode
  /** Ellipsis menu, after the controls. */
  menu?: ReactNode
}>): ReactElement {
  return (
    <div className="@container">
      <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 @2xl:grid-cols-[1fr_auto_1fr]">
        <div className="grid min-w-0 gap-1.5">{children}</div>
        {center}
        {action || menu ? (
          <div className="col-span-full flex items-center gap-2 @2xl:col-span-1 @2xl:justify-end">
            {action ? (
              <div className="flex grow flex-wrap items-center gap-2 *:grow @2xl:grow-0 @2xl:flex-nowrap @2xl:*:grow-0">
                {action}
              </div>
            ) : null}
            {menu}
          </div>
        ) : null}
      </div>
    </div>
  )
}

/** Title row of a widget card, with optional controls on the end. */
export function WidgetHeader({
  action,
  center,
  density,
  description,
  menu,
  title,
  titleId,
}: Readonly<{
  /** Controls shown at the end of the header. */
  action?: ReactNode
  /** Control in the middle of the header. */
  center?: ReactNode
  /** Density of the card, which sets the size of the title. */
  density: CardDensity
  /** Muted text under the title. */
  description?: ReactNode
  /** Ellipsis menu, after `action`. */
  menu?: ReactNode
  /** Heading text. */
  title: ReactNode
  /** `id` of the heading, for the card `aria-labelledby`. */
  titleId: string
}>): ReactElement {
  const heading = (
    <>
      <CardTitle className={widgetTitleClassName[density]} id={titleId}>
        {title}
      </CardTitle>
      {description ? <CardDescription>{description}</CardDescription> : null}
    </>
  )
  if (center)
    return (
      <CardHeader className="grid-rows-1">
        <WidgetCenteredRow action={action} center={center} menu={menu}>
          {heading}
        </WidgetCenteredRow>
      </CardHeader>
    )
  return (
    <CardHeader
      className={description ? undefined : 'grid-rows-1 items-center'}
    >
      {heading}
      {action || menu ? (
        <CardAction className={cn('self-center', !description && 'row-span-1')}>
          <div className="flex items-center gap-1">
            {action}
            {menu}
          </div>
        </CardAction>
      ) : null}
    </CardHeader>
  )
}
