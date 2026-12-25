import { CheckIcon, XIcon } from '@phosphor-icons/react'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { formatDate } from '@tc96/core/helpers/date'
import { getInitials } from '@tc96/core/helpers/initials'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import type { SuggestionChange, SuggestionKind } from './types'

export interface SuggestionReviewLabels {
  accept: string
  acceptChange: (change: SuggestionChange) => string
  empty: string
  kind: Record<SuggestionKind, string>
  list: string
  now: string
  reject: string
  rejectChange: (change: SuggestionChange) => string
  was: string
}

export interface SuggestionReviewListProps {
  /** Id of the change that is highlighted, if any. */
  activeId?: string | null
  /** The pending changes, in document order. */
  changes: readonly SuggestionChange[]
  /** Merged into the root classes. */
  className?: string
  /** Formats the time of a change; defaults to a numeric date and time. */
  formatTime?: (date: Date) => string
  /** The texts of the block, already resolved with their defaults. */
  labels: SuggestionReviewLabels
  /** BCP 47 locale of the default time format. Defaults to `en-US`. */
  locale?: string | undefined
  /** Called with the change id when its accept button is pressed. */
  onAccept: (id: string) => void
  /** Called with the change id when its reject button is pressed. */
  onReject: (id: string) => void
  /**
   * Called with the change id when its card is selected, to scroll the editor to it.
   */
  onSelect?: (id: string) => void
}

const kindVariant = {
  delete: 'error',
  insert: 'success',
  replace: 'info',
} as const satisfies Record<SuggestionKind, string>

/**
 * A list of tracked changes as cards, each with its author, time, before and after text and accept and reject buttons. It never applies a change: the callbacks belong to the editor.
 */
export function SuggestionReviewList({
  activeId = null,
  changes,
  className,
  labels,
  locale,
  formatTime = (date) => formatDate(date, 'dateTimeNumeric', { locale }),
  onAccept,
  onReject,
  onSelect,
}: Readonly<SuggestionReviewListProps>): ReactElement {
  if (changes.length === 0)
    return (
      <p
        className={cn('p-4 text-muted-foreground text-sm', className)}
        data-slot="suggestion-review-empty"
      >
        {labels.empty}
      </p>
    )
  return (
    <ul
      aria-label={labels.list}
      className={cn('flex flex-col gap-2', className)}
      data-slot="suggestion-review-list"
    >
      {changes.map((change) => {
        const active = change.id === activeId
        return (
          <li
            className={cn(
              'flex flex-col gap-2 rounded-lg border bg-card p-3 text-card-foreground text-sm',
              active && 'border-ring ring-1 ring-ring',
            )}
            data-active={active ? 'true' : undefined}
            data-kind={change.kind}
            data-slot="suggestion-review-item"
            data-suggestion-id={change.id}
            key={change.id}
          >
            <button
              aria-current={active ? 'true' : undefined}
              className="flex w-full flex-col gap-2 rounded-md text-start outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() => onSelect?.(change.id)}
              type="button"
            >
              <span className="flex items-center gap-2">
                <Avatar size="sm">
                  <AvatarFallback>
                    {getInitials(change.author.name)}
                  </AvatarFallback>
                </Avatar>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">
                    {change.author.name}
                  </span>
                  <time
                    className="block text-muted-foreground text-xs"
                    dateTime={change.createdAt.toISOString()}
                  >
                    {formatTime(change.createdAt)}
                  </time>
                </span>
                <Badge variant={kindVariant[change.kind]}>
                  {labels.kind[change.kind]}
                </Badge>
              </span>
              {change.before ? (
                <span className="block">
                  <span className="block text-muted-foreground text-xs">
                    {labels.was}
                  </span>
                  <del
                    className="line-clamp-3 text-destructive-foreground"
                    data-slot="suggestion-review-before"
                  >
                    {change.before}
                  </del>
                </span>
              ) : null}
              {change.after ? (
                <span className="block">
                  <span className="block text-muted-foreground text-xs">
                    {labels.now}
                  </span>
                  <ins
                    className="line-clamp-3 text-success-foreground no-underline"
                    data-slot="suggestion-review-after"
                  >
                    {change.after}
                  </ins>
                </span>
              ) : null}
            </button>
            <div className="flex justify-end gap-2">
              <Button
                aria-label={labels.rejectChange(change)}
                onClick={() => onReject(change.id)}
                size="sm"
                variant="outline"
              >
                <XIcon aria-hidden="true" />
                {labels.reject}
              </Button>
              <Button
                aria-label={labels.acceptChange(change)}
                onClick={() => onAccept(change.id)}
                size="sm"
              >
                <CheckIcon aria-hidden="true" />
                {labels.accept}
              </Button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
