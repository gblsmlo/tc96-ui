import { XIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import type { ActivityComposerQuoteProps } from '../../core'

/** The comment being answered, above the field of an `ActivityComposer`: its author and a one-line excerpt beside a start rail, and an optional remove button. */
export function ActivityComposerQuote({
  actor,
  children,
  className,
  onRemove,
  removeLabel,
  ...props
}: Readonly<ActivityComposerQuoteProps>): ReactElement {
  return (
    <div
      className={cn(
        'mb-2 flex items-start gap-2 border-s-2 ps-3 text-sm',
        className,
      )}
      data-slot="activity-composer-quote"
      {...props}
    >
      <div className="min-w-0 flex-1">
        <p className="font-medium text-xs">{actor}</p>
        <p className="truncate text-muted-foreground">{children}</p>
      </div>
      {onRemove ? (
        <Button
          aria-label={removeLabel}
          onClick={onRemove}
          size="icon-sm"
          variant="ghost"
        >
          <XIcon aria-hidden="true" />
        </Button>
      ) : null}
    </div>
  )
}
