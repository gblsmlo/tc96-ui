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
  actions?: readonly RecordGroupRowAction[]
  at: string
  atLabel: string
  atTitle?: string
  done?: boolean
  id: string
  kind: RecordGroupActivity3Kind
  overdue?: boolean
  title: string
}

export interface RecordGroupActivity3Labels extends RecordGroupBlockLabels {
  rowActions: (title: string) => string
}

export interface RecordGroupActivity3Props extends RecordGroupBlockProps {
  entries: readonly RecordGroupActivity3Entry[]
  labels?: Partial<RecordGroupActivity3Labels>
  onEntryAction?: (entryId: string, actionId: string) => void
  onOpen: (entryId: string) => void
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
