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
import { WidgetHeader } from './widget-header'
import { type WidgetAction, WidgetMenu } from './widget-menu'
import { widgetGapClassName, widgetTextClassName } from './widget-scale'
import { usePatternTexts } from '../../locale/use-pattern-texts'
import { defaultWidgetTexts } from '../lib/texts'

export type { WidgetAction }

/** `card` keeps the header inside the card; `frame` puts it on a frame around the card. */
export type WidgetVariant = 'card' | 'frame'

/** Texts of the loading and error states of a `Widget`; the optional ones come from the locale. */
export interface WidgetLoadLabels {
  /** Text under the error title. */
  errorDescription?: string
  /** Title of the error state. */
  errorTitle: string
  /** Accessible name of the loading state. */
  loading: string
  /** Text of the retry button. */
  retry?: string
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
  /** Defaults to `card`. */
  variant?: WidgetVariant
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
  const texts = usePatternTexts('widgets', defaultWidgetTexts)
  const titleId = useId()
  const labels = { ...texts.load, ...labelsProp }
  const hasTitle = title !== undefined && title !== null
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
  const controls =
    action || menu ? (
      <div className="flex items-center gap-1">
        {action}
        {menu}
      </div>
    ) : null

  function content(): ReactNode {
    if (pending)
      return (
        <output
          aria-busy="true"
          aria-label={labels.loading}
          className="block"
          data-slot="widget-skeleton"
        >
          {skeleton}
        </output>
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
        <p className={widgetTextClassName.label} data-slot="widget-empty">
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

  const root =
    variant === 'frame' ? (
      <CardFrame
        className={cn('min-w-0', className)}
        data-density={density}
        {...rootProps}
        {...props}
      >
        {hasTitle ? (
          <CardFrameHeader>
            <CardFrameTitle id={titleId}>{title}</CardFrameTitle>
            {description ? (
              <CardFrameDescription>{description}</CardFrameDescription>
            ) : null}
            {controls ? <CardFrameAction>{controls}</CardFrameAction> : null}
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
            action={controls}
            density={density}
            description={description}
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
