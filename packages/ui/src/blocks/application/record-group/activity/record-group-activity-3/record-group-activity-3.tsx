'use client'

import { FlagIcon } from '@phosphor-icons/react'
import { Checkbox } from '@tc96/ui/checkbox'
import { IconFrame } from '@tc96/ui/icon-frame'
import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupItem } from '@tc96/ui/patterns/records/group/composition/record-group-item/record-group-item'
import { cn } from '@tc96/utils'
import { recordGroupMetaClassName } from '../../shared/classes'
import { defaultRecordGroupBlockLabels } from '../../shared/labels'
import { RecordGroupOpenTitle } from '../../shared/record-group-open-title'
import { RecordGroupRowMenu } from '../../shared/record-group-row-menu'
import { recordGroupShell } from '../../shared/record-group-shell'
import { recordGroupToneColor } from '../../shared/tone'
import type {
  RecordGroupBlockLabels,
  RecordGroupBlockProps,
  RecordGroupRowAction,
} from '../../shared/types'

export type RecordGroupActivity3Kind = 'appointment' | 'deadline' | 'task'

export interface RecordGroupActivity3Entry {
  /** Actions of the row menu; the menu is omitted when empty. */
  actions?: readonly RecordGroupRowAction[]
  /** ISO timestamp of the entry, used as the `dateTime` of the time element. */
  at: string
  /** Prepared text of the date. */
  atLabel: string
  /** Prepared absolute date shown as the `title` of the date. */
  atTitle?: string
  /** Marks a task as done; the title is struck through. */
  done?: boolean
  /** Stable id of the entry. */
  id: string
  /** Decides the leading: a checkbox for a task, a flag for a deadline, a calendar for an appointment. */
  kind: RecordGroupActivity3Kind
  /** Colors the date with the danger tone and sets `data-overdue`. */
  overdue?: boolean
  /** Title of the entry, shown as the button that opens it. */
  title: string
}

export interface RecordGroupActivity3Labels extends RecordGroupBlockLabels {
  rowActions: (title: string) => string
}

export interface RecordGroupActivity3Props extends RecordGroupBlockProps {
  /** Entries to list, already filtered and sorted. */
  entries: readonly RecordGroupActivity3Entry[]
  /** Overrides for the default English labels. */
  labels?: Partial<RecordGroupActivity3Labels>
  /** Called with the entry id and the id of the chosen row action. */
  onEntryAction?: (entryId: string, actionId: string) => void
  /** Called with the entry id when its title is pressed. */
  onOpen: (entryId: string) => void
  /** Called with the entry id and the new done state when a task checkbox changes. */
  onToggle: (entryId: string, done: boolean) => void
}

export const defaultRecordGroupActivity3Labels: RecordGroupActivity3Labels = {
  ...defaultRecordGroupBlockLabels,
  empty: 'No tasks, deadlines or appointments yet',
  loading: 'Loading agenda',
  rowActions: (title) => `Actions for ${title}`,
  title: 'Agenda',
}

function EntryMarker({
  entry,
  onToggle,
}: Readonly<{
  entry: RecordGroupActivity3Entry
  onToggle: RecordGroupActivity3Props['onToggle']
}>) {
  if (entry.kind === 'task') {
    return (
      <span className="flex size-6 items-center justify-center">
        <Checkbox
          aria-label={entry.title}
          checked={entry.done ?? false}
          onCheckedChange={(checked) => onToggle(entry.id, checked === true)}
        />
      </span>
    )
  }

  const deadline = entry.kind === 'deadline'
  const Icon = deadline ? FlagIcon : propertyIcons.schedule

  return (
    <IconFrame
      color={recordGroupToneColor(deadline ? 'danger' : 'info')}
      shape="rounded"
      size="xs"
    >
      <Icon aria-hidden="true" />
    </IconFrame>
  )
}

/** The agenda of a record: tasks, deadlines and appointments in one `RecordGroup`. A task leads with a checkbox, the other kinds with an `IconFrame`; each row has an open button, a date and the three-dots row menu. It filters nothing and never fetches. */
export function RecordGroupActivity3({
  entries,
  labels: labelsProp,
  onEntryAction,
  onOpen,
  onToggle,
  ...props
}: Readonly<RecordGroupActivity3Props>) {
  const labels = { ...defaultRecordGroupActivity3Labels, ...labelsProp }

  return (
    <RecordGroup {...recordGroupShell(props, labels, entries.length)}>
      {entries.map((entry) => (
        <RecordGroupItem
          interactive
          key={entry.id}
          leading={<EntryMarker entry={entry} onToggle={onToggle} />}
          title={
            <RecordGroupOpenTitle
              className={cn(entry.done && 'text-muted-foreground line-through')}
              onClick={() => onOpen(entry.id)}
            >
              {entry.title}
            </RecordGroupOpenTitle>
          }
        >
          <time
            className={recordGroupMetaClassName}
            dateTime={entry.at}
            data-overdue={entry.overdue ? 'true' : undefined}
            style={
              entry.overdue
                ? { color: recordGroupToneColor('danger') }
                : undefined
            }
            title={entry.atTitle}
          >
            {entry.atLabel}
          </time>
          <RecordGroupRowMenu
            actions={entry.actions ?? []}
            label={labels.rowActions(entry.title)}
            onAction={(actionId) => onEntryAction?.(entry.id, actionId)}
          />
        </RecordGroupItem>
      ))}
    </RecordGroup>
  )
}
