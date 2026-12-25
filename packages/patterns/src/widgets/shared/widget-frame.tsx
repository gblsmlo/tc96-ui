import { StateSurface } from '../../state-surface/composition/state-surface/state-surface'
import { Button } from '@tc96/primitives/button'
import { CardPanel } from '@tc96/primitives/card'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import { WidgetHeader } from './widget-header'
import { WidgetShell, type WidgetShellProps } from './widget-shell'

/** Texts of the loading and error states of a `WidgetFrame`. */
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

/** Props of `WidgetFrame`. */
export interface WidgetFrameProps
  extends Omit<WidgetShellProps, 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header; needs `title`. */
  action?: ReactNode
  /** Text shown in place of the content when there is nothing to list. */
  empty?: ReactNode
  /** Texts of the states; any key left out keeps its English default. */
  labels?: Partial<WidgetLoadLabels>
  /** Placeholder shapes shown while `pending`. */
  skeleton: ReactNode
  /** Heading; also names the region. Without it, name the card with `aria-label` or `aria-labelledby`. */
  title?: ReactNode
}

const defaultLabels: WidgetLoadLabels = {
  errorDescription: 'Check your connection and try again.',
  errorTitle: 'Could not load the data',
  loading: 'Loading',
  retry: 'Try again',
}

/**
 * The card of a widget, never narrower than 320px (`min-w-80`), with an
 * optional header and one state at a time: loading, error, empty or the
 * content.
 */
export function WidgetFrame({
  action,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  children,
  className,
  density = 'medium',
  empty,
  error = false,
  labels: labelsProp,
  onRetry,
  pending = false,
  skeleton,
  title,
  ...props
}: Readonly<WidgetFrameProps>): ReactElement {
  const titleId = useId()
  const labels = { ...defaultLabels, ...labelsProp }
  const hasTitle = title !== undefined && title !== null
  const stateName = pending
    ? labels.loading
    : error
      ? labels.errorTitle
      : undefined
  // The element `aria-labelledby` points at is part of the content, which is
  // not on the page while a state takes its place.
  const labelledBy = hasTitle ? titleId : stateName ? undefined : ariaLabelledBy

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
        <p className="text-muted-foreground text-sm" data-slot="widget-empty">
          {empty}
        </p>
      )
    return children
  }

  return (
    <WidgetShell
      aria-label={labelledBy ? undefined : (ariaLabel ?? stateName)}
      aria-labelledby={labelledBy}
      className={cn('min-w-80', className)}
      density={density}
      {...props}
    >
      {hasTitle ? (
        <WidgetHeader action={action} title={title} titleId={titleId} />
      ) : null}
      <CardPanel className="grid grid-cols-1 gap-5">{content()}</CardPanel>
    </WidgetShell>
  )
}
