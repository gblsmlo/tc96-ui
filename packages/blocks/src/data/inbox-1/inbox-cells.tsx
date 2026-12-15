'use client'

import type { CollectionRecordAction } from '@tc96/patterns/collection/core'
import type { CollectionCell } from '@tc96/patterns/collection/parts'
import { Button } from '@tc96/primitives/button'
import { Tooltip, TooltipPopup, TooltipTrigger } from '@tc96/primitives/tooltip'
import { cn } from '@tc96/utils'
import { useId } from 'react'
import type { inboxDefinition } from './inbox-definition'
import { inboxCategoryOf } from './inbox-options'
import type { InboxEntry, InboxPartsOptions } from './types'

type InboxCell = CollectionCell<typeof inboxDefinition, InboxPartsOptions>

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

/** Renders the read toggle of an `Inbox` entry; clicking reports an `edit` action for `read`. */
export const InboxReadCell: InboxCell = ({ record, report, texts }) => {
  const state = record.read ? 'read' : 'unread'
  const label = (record.read ? texts.markUnread : texts.markRead).replace(
    '{title}',
    record.title,
  )

  return (
    <Button
      aria-label={label}
      className="rounded-full"
      data-read={state}
      onClick={() =>
        report({
          field: 'read',
          id: record.id,
          type: 'edit',
          value: !record.read,
        })
      }
      size="icon-xs"
      type="button"
      variant="ghost"
    >
      <ReadDot read={record.read} />
    </Button>
  )
}

/** Renders the title of an `Inbox` entry, bold while unread. */
export const InboxEntryCell: InboxCell = ({ record }) => (
  <span
    className={cn(
      'block min-w-0 truncate',
      record.read ? 'font-normal' : 'font-semibold',
    )}
  >
    {record.title}
  </span>
)

/** Renders the category of an `Inbox` entry with its icon. */
export const InboxAreaCell: InboxCell = ({ icons, labels, record }) => {
  const category = inboxCategoryOf(record.kind)
  const AreaIcon = icons[category]
  return (
    <span className="flex min-w-0 items-center gap-1.5">
      {AreaIcon ? (
        <span aria-hidden="true" className="inline-flex shrink-0">
          <AreaIcon className="size-4" />
        </span>
      ) : null}
      <span className="truncate">{labels.views[category]}</span>
    </span>
  )
}

/** Renders the origin of an `Inbox` entry. */
export const InboxOriginCell: InboxCell = ({ record, texts }) => (
  <span className="whitespace-nowrap">{texts.origins[record.origin]}</span>
)

/** Renders the reason of an `Inbox` entry. */
export const InboxReasonCell: InboxCell = ({ record }) => (
  <span className="block max-w-80 truncate text-muted-foreground">
    {record.reason}
  </span>
)

/** Renders the due date of an `Inbox` entry, styled by tone, or the empty mark when absent. */
export const InboxDueCell: InboxCell = ({ options, record, texts }) => {
  const { due } = record
  if (!due)
    return (
      <span
        aria-label={texts.noDue}
        className="text-muted-foreground"
        role="img"
      >
        {texts.noDueMark}
      </span>
    )
  return (
    <span
      className={cn('whitespace-nowrap', options.dueToneClasses[due.tone])}
      data-tone={due.tone}
    >
      {due.label}
    </span>
  )
}

/** Renders the received time of an `Inbox` entry, with a tooltip and open trigger when a hint is present. */
export const InboxReceivedCell: InboxCell = ({ record, report }) => {
  const className = 'whitespace-nowrap text-muted-foreground tabular-nums'
  if (!record.receivedHint)
    return <span className={className}>{record.received}</span>

  return (
    <InboxReceivedHint
      className={className}
      hint={record.receivedHint}
      record={record}
      report={report}
    />
  )
}

function InboxReceivedHint({
  className,
  hint,
  record,
  report,
}: Readonly<{
  className: string
  hint: string
  record: InboxEntry
  report: (action: CollectionRecordAction<typeof inboxDefinition>) => void
}>) {
  const hintId = useId()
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
          record.openable !== false
            ? () => report({ id: record.id, type: 'open' })
            : undefined
        }
        render={<button type="button" />}
      >
        {record.received}
      </TooltipTrigger>
      <span hidden id={hintId}>
        {hint}
      </span>
      <TooltipPopup>{hint}</TooltipPopup>
    </Tooltip>
  )
}
