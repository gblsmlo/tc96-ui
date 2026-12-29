import { StateSurface } from '../../state-surface/composition/state-surface/state-surface'
import { Button } from '@tc96/primitives/button'
import {
  Card,
  CardFrame,
  CardFrameAction,
  CardFrameDescription,
  CardFrameHeader,
  CardFrameTitle,
  CardPanel,
} from '@tc96/primitives/card'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import type { WidgetSurfaceTone } from '../types'
import { WidgetBar } from './widget-bar'
import { WidgetCenteredRow, WidgetHeader } from './widget-header'
import { type WidgetAction, WidgetMenu } from './widget-menu'
import { widgetGapClassName, widgetTextClassName } from './widget-scale'

export type { WidgetAction }

/** `card` keeps the header inside the card; `frame` puts it on a frame around the card; `bar` is one line, 32px tall, with no header, for the header of an app. */
export type WidgetVariant = 'bar' | 'card' | 'frame'

/** Texts of the loading and error states of a `Widget`. */
export interface WidgetLoadLabels {
  /** Text under the error title. */
  errorDescription: string
  /** Title of the error state. */
  errorTitle: string
  /** Accessible name of the loading state. */
  loading: string
  /** Text of the retry button. */
  retry: string
}

/** Props that put a widget in its loading or error state. */
export interface WidgetLoadProps {
  /** Shows the error state; `pending` wins over it. */
  error?: boolean
  /** Called by the retry button of the error state; without it there is no button. */
  onRetry?: () => void
  /** Shows the skeleton in place of the content. */
  pending?: boolean
}

/** Props of `Widget`. */
export interface WidgetProps
  extends Omit<ComponentProps<typeof Card>, 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header; needs `title`. */
  action?: ReactNode
  /** Entries of the ellipsis menu at the end of the header, after `action`. The menu needs `title`, `actionsLabel` and `onActionSelect`. */
  actions?: readonly WidgetAction[]
  /** Accessible name of the menu button. */
  actionsLabel?: string
  /** Control shown in the middle of the header, such as the period on screen; needs `title`. In a narrow widget it moves to the end of the title, and `action` takes the row below. */
  center?: ReactNode
  /** Muted text under the title; needs `title`. */
  description?: ReactNode
  /** Text shown in place of the content when there is nothing to list. */
  empty?: ReactNode
  /** Texts of the states; any key left out keeps its English default. */
  labels?: Partial<WidgetLoadLabels>
  /** Called with the id of the chosen action. */
  onActionSelect?: (actionId: string) => void
  /** Placeholder shapes shown while `pending`. */
  skeleton?: ReactNode
  /** Heading; names the region unless `aria-labelledby` is passed. Without it, name the widget with `aria-label` or `aria-labelledby`. */
  title?: ReactNode
  /** `inverted` renders the widget in the dark palette of the theme. Defaults to `default`. */
  tone?: WidgetSurfaceTone
  /** Defaults to `card`. A `bar` draws no header, so it is named with `aria-label`. */
  variant?: WidgetVariant
}

const defaultLabels: WidgetLoadLabels = {
  errorDescription: 'Check your connection and try again.',
  errorTitle: 'Could not load the data',
  loading: 'Loading',
  retry: 'Try again',
}

/**
 * The surface of a widget, with an optional header and one state at a time:
 * loading, error, empty or the content. It sets no width: the container it
 * sits in decides it.
 */
export function Widget({
  action,
  actions,
  actionsLabel,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  center,
  children,
  className,
  density = 'comfortable',
  description,
  empty,
  error = false,
  labels: labelsProp,
  onActionSelect,
  onRetry,
  pending = false,
  render = <section />,
  skeleton,
  title,
  tone = 'default',
  variant = 'card',
  ...props
}: Readonly<WidgetProps>): ReactElement {
  const titleId = useId()
  const labels = { ...defaultLabels, ...labelsProp }
  const hasTitle = variant !== 'bar' && title !== undefined && title !== null
  const stateName = pending
    ? labels.loading
    : error
      ? labels.errorTitle
      : undefined
  // The element `aria-labelledby` points at is part of the content, which is
  // not on the page while a state takes its place.
  const contentLabelledBy = stateName ? undefined : ariaLabelledBy
  const labelledBy = contentLabelledBy ?? (hasTitle ? titleId : undefined)

  const menu =
    actions?.length && onActionSelect !== undefined && actionsLabel ? (
      <WidgetMenu
        actions={actions}
        label={actionsLabel}
        onSelect={onActionSelect}
      />
    ) : null
  function content(): ReactNode {
    if (pending)
      return (
        <output
          aria-busy="true"
          aria-label={labels.loading}
          className={variant === 'bar' ? 'pe-2' : 'block'}
          data-slot="widget-skeleton"
        >
          {skeleton}
        </output>
      )
    if (error && variant === 'bar')
      return (
        <>
          <span className="truncate pe-2 text-muted-foreground">
            {labels.errorTitle}
          </span>
          {onRetry ? (
            <Button onClick={onRetry} size="sm" type="button" variant="ghost">
              {labels.retry}
            </Button>
          ) : null}
        </>
      )
    if (error)
      return (
        <StateSurface
          actions={
            onRetry ? (
              <Button
                onClick={onRetry}
                size="sm"
                type="button"
                variant="outline"
              >
                {labels.retry}
              </Button>
            ) : undefined
          }
          description={labels.errorDescription}
          kind="error"
          title={labels.errorTitle}
        />
      )
    if (empty !== undefined && empty !== null)
      return (
        <p
          className={cn(
            widgetTextClassName.label,
            variant === 'bar' && 'truncate pe-2',
          )}
          data-slot="widget-empty"
        >
          {empty}
        </p>
      )
    return children
  }

  const panel = (
    <CardPanel
      className={cn(
        'grid grid-cols-1 content-start',
        widgetGapClassName[density],
      )}
    >
      {content()}
    </CardPanel>
  )
  const rootProps = {
    'aria-label': labelledBy ? undefined : (ariaLabel ?? stateName),
    'aria-labelledby': labelledBy,
    'data-tone': tone,
    'data-variant': variant,
    render,
  }

  const frameHeading = (
    <>
      <CardFrameTitle id={titleId}>{title}</CardFrameTitle>
      {description ? (
        <CardFrameDescription>{description}</CardFrameDescription>
      ) : null}
    </>
  )

  const root =
    variant === 'bar' ? (
      <WidgetBar className={className} {...rootProps} {...props}>
        {content()}
      </WidgetBar>
    ) : variant === 'frame' ? (
      <CardFrame
        className={cn('min-w-0', className)}
        data-density={density}
        {...rootProps}
        {...props}
      >
        {hasTitle && center ? (
          <CardFrameHeader className="grid-rows-1">
            <WidgetCenteredRow action={action} center={center} menu={menu}>
              {frameHeading}
            </WidgetCenteredRow>
          </CardFrameHeader>
        ) : hasTitle ? (
          <CardFrameHeader>
            {frameHeading}
            {action || menu ? (
              <CardFrameAction>
                <div className="flex items-center gap-1">
                  {action}
                  {menu}
                </div>
              </CardFrameAction>
            ) : null}
          </CardFrameHeader>
        ) : null}
        <Card density={density}>{panel}</Card>
      </CardFrame>
    ) : (
      <Card
        className={cn('min-w-0', className)}
        density={density}
        {...rootProps}
        {...props}
      >
        {hasTitle ? (
          <WidgetHeader
            action={action}
            center={center}
            density={density}
            description={description}
            menu={menu}
            title={title}
            titleId={titleId}
          />
        ) : null}
        {panel}
      </Card>
    )

  return tone === 'inverted' ? (
    <div className="dark contents" data-slot="widget-scope">
      {root}
    </div>
  ) : (
    root
  )
}
