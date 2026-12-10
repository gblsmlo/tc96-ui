import type { Icon } from '@phosphor-icons/react'
import { Button } from '@tc96/ui/button'
import { Tooltip, TooltipPopup, TooltipTrigger } from '@tc96/ui/tooltip'
import { cn } from '@tc96/utils'
import { useId } from 'react'
import { inboxCategoryOf } from './inbox-options'
import type {
  InboxCategory,
  InboxDueTone,
  InboxEntry,
  InboxLabels,
} from './types'

export interface InboxFieldContext {
  dueToneClasses: Readonly<Record<InboxDueTone, string | undefined>>
  icons: Readonly<Record<InboxCategory | 'all', Icon>>
  labels: InboxLabels
  onOpen?: (entryId: string) => void
  onReadChange?: (entryId: string, read: boolean) => void
}

interface FieldProps {
  context: InboxFieldContext
  entry: InboxEntry
}

export const opensEntry = (entry: InboxEntry) => entry.openable !== false

function ReadDot({ read }: Readonly<{ read: boolean }>) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'block size-2.5 rounded-full',
        read ? 'border border-muted-foreground' : 'bg-primary',
      )}
      data-slot="inbox-read-dot"
    />
  )
}

/** Renders the read value of a `Inbox` record as a property display. Takes prepared values; it never fetches or edits them. */
export function InboxReadField({ context, entry }: Readonly<FieldProps>) {
  const { labels, onReadChange } = context
  const state = entry.read ? 'read' : 'unread'

  if (!onReadChange)
    return (
      <span
        aria-label={labels.readStates[state]}
        className="inline-flex size-6 items-center justify-center"
        data-read={state}
        role="img"
      >
        <ReadDot read={entry.read} />
      </span>
    )

  return (
    <Button
      aria-label={
        entry.read
          ? labels.markUnread(entry.title)
          : labels.markRead(entry.title)
      }
      className="rounded-full"
      data-read={state}
      onClick={() => onReadChange(entry.id, !entry.read)}
      size="icon-xs"
      type="button"
      variant="ghost"
    >
      <ReadDot read={entry.read} />
    </Button>
  )
}

/** Renders the entry value of a `Inbox` record as a property display. Takes prepared values; it never fetches or edits them. */
export function InboxEntryField({ entry }: Readonly<FieldProps>) {
  return (
    <span
      className={cn(
        'block min-w-0 truncate',
        entry.read ? 'font-normal' : 'font-semibold',
      )}
    >
      {entry.title}
    </span>
  )
}

/** Renders the area of a `Inbox` record, its category with the category icon. Takes prepared values; it never fetches or edits them. */
export function InboxAreaField({ context, entry }: Readonly<FieldProps>) {
  const category = inboxCategoryOf(entry.kind)
  const AreaIcon = context.icons[category]
  return (
    <span className="flex min-w-0 items-center gap-1.5">
      <AreaIcon aria-hidden="true" className="size-4 shrink-0" />
      <span className="truncate">{context.labels.categories[category]}</span>
    </span>
  )
}

/** Renders the due value of a `Inbox` record as a property display. Takes prepared values; it never fetches or edits them. */
export function InboxDueField({ context, entry }: Readonly<FieldProps>) {
  const { due } = entry
  if (!due)
    return (
      <span
        aria-label={context.labels.noDue}
        className="text-muted-foreground"
        role="img"
      >
        {context.labels.noDueMark}
      </span>
    )
  return (
    <span
      className={cn('whitespace-nowrap', context.dueToneClasses[due.tone])}
      data-tone={due.tone}
    >
      {due.label}
    </span>
  )
}

/** Renders the received value of a `Inbox` record as a property display. Takes prepared values; it never fetches or edits them. */
export function InboxReceivedField({ context, entry }: Readonly<FieldProps>) {
  const className = 'whitespace-nowrap text-muted-foreground tabular-nums'
  if (!entry.receivedHint)
    return <span className={className}>{entry.received}</span>

  return (
    <InboxReceivedHint
      className={className}
      context={context}
      entry={entry}
      hint={entry.receivedHint}
    />
  )
}

function InboxReceivedHint({
  className,
  context,
  entry,
  hint,
}: Readonly<FieldProps & { className: string; hint: string }>) {
  const hintId = useId()
  const { onOpen } = context
  return (
    <Tooltip>
      <TooltipTrigger
        aria-describedby={hintId}
        className={cn(
          className,
          'cursor-pointer rounded-sm bg-transparent p-0 outline-none focus-visible:ring-2 focus-visible:ring-ring',
        )}
        data-slot="inbox-received"
        onClick={
          onOpen && opensEntry(entry) ? () => onOpen(entry.id) : undefined
        }
        render={<button type="button" />}
      >
        {entry.received}
      </TooltipTrigger>
      <span hidden id={hintId}>
        {hint}
      </span>
      <TooltipPopup>{hint}</TooltipPopup>
    </Tooltip>
  )
}
