'use client'

import {
  PersonAvatar,
  type PersonPropertyOption,
} from '@tc96/ui/patterns/properties/display/person/person-option-content'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupLink } from '@tc96/ui/patterns/records/group/composition/record-group-link/record-group-link'
import { useMemo } from 'react'
import { defaultRecordGroupBlockLabels } from '../../shared/labels'
import { recordGroupShell } from '../../shared/record-group-shell'
import type {
  RecordGroupBlockLabels,
  RecordGroupBlockProps,
} from '../../shared/types'

export interface RecordGroupActivity2Note {
  author: PersonPropertyOption
  id: string
  preview: string
  title: string
  updatedAt: string
}

export interface RecordGroupActivity2Labels extends RecordGroupBlockLabels {
  emptyPreview: string
  justNow: string
  untitled: string
}

export interface RecordGroupActivity2Props extends RecordGroupBlockProps {
  labels?: Partial<RecordGroupActivity2Labels>
  locale?: string
  notes: readonly RecordGroupActivity2Note[]
  now?: Date
  onOpenNote: (id: string) => void
}

export const defaultRecordGroupActivity2Labels: RecordGroupActivity2Labels = {
  ...defaultRecordGroupBlockLabels,
  add: 'New note',
  empty: 'No notes yet',
  emptyPreview: 'This note has no content',
  justNow: 'now',
  loading: 'Loading notes',
  title: 'Notes',
  untitled: 'Untitled note',
}

function formatAge(
  updatedAt: string,
  now: Date,
  formatter: Intl.RelativeTimeFormat,
  justNow: string,
): string {
  const minutes = Math.round((Date.parse(updatedAt) - now.getTime()) / 60_000)
  if (minutes > -1) return justNow
  if (minutes > -60) return formatter.format(minutes, 'minute')
  const hours = Math.round(minutes / 60)
  if (hours > -24) return formatter.format(hours, 'hour')
  return formatter.format(Math.round(hours / 24), 'day')
}

export function RecordGroupActivity2({
  labels: labelsProp,
  locale = 'en-US',
  notes,
  now,
  onOpenNote,
  ...props
}: Readonly<RecordGroupActivity2Props>) {
  const labels = { ...defaultRecordGroupActivity2Labels, ...labelsProp }
  const formatter = useMemo(
    () => new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }),
    [locale],
  )
  const reference = now ?? new Date()

  return (
    <RecordGroup {...recordGroupShell(props, labels, notes.length)}>
      {notes.map((note) => (
        <RecordGroupLink
          key={note.id}
          leading={
            <span aria-hidden="true" className="flex">
              <PersonAvatar option={note.author} size="sm" />
            </span>
          }
          meta={
            <time className="tabular-nums" dateTime={note.updatedAt}>
              {formatAge(note.updatedAt, reference, formatter, labels.justNow)}
            </time>
          }
          onClick={() => onOpenNote(note.id)}
          render={<button type="button" />}
        >
          {note.title.trim() === '' ? labels.untitled : note.title}{' '}
          <span className="text-muted-foreground">
            {note.preview.trim() === '' ? labels.emptyPreview : note.preview}
          </span>
        </RecordGroupLink>
      ))}
    </RecordGroup>
  )
}
