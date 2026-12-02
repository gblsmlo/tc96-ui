'use client'

import { RobotIcon } from '@phosphor-icons/react'
import { IconFrame } from '@tc96/ui/icon-frame'
import {
  PersonAvatar,
  type PersonPropertyOption,
} from '@tc96/ui/patterns/properties/display/person/person-option-content'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupItem } from '@tc96/ui/patterns/records/group/composition/record-group-item/record-group-item'
import { recordGroupMetaClassName } from '../../shared/classes'
import { defaultRecordGroupBlockLabels } from '../../shared/labels'
import { recordGroupShell } from '../../shared/record-group-shell'
import type {
  RecordGroupBlockLabels,
  RecordGroupBlockProps,
} from '../../shared/types'

export interface RecordGroupActivity1Entry {
  /** Who made the change; shown as an avatar and the name in the sentence. */
  actor: PersonPropertyOption
  /** ISO timestamp of the change, used as the `dateTime` of the time element. */
  at: string
  /** Prepared text of the time, such as a relative date. */
  atLabel: string
  /** Prepared absolute date shown as the `title` of the time. */
  atTitle?: string
  /** Stable id of the entry. */
  id: string
  /** What the property changed to, shown after the preposition. */
  object?: string
  /** Muted word between the subject and the object. */
  preposition?: string
  /** The property or record that changed. */
  subject?: string
  /** Marks an automated entry; the avatar becomes a robot icon. */
  system?: boolean
  /** Muted verb of the sentence. */
  verb: string
}

export type RecordGroupActivity1Labels = RecordGroupBlockLabels

export interface RecordGroupActivity1Props extends RecordGroupBlockProps {
  /** Entries to list, already filtered and sorted. */
  entries: readonly RecordGroupActivity1Entry[]
  /** Overrides for the default English labels. */
  labels?: Partial<RecordGroupActivity1Labels>
}

export const defaultRecordGroupActivity1Labels: RecordGroupActivity1Labels = {
  ...defaultRecordGroupBlockLabels,
  empty: 'No activity yet',
  loading: 'Loading activity',
  title: 'Activity',
}

function Sentence({
  actor,
  object,
  preposition,
  subject,
  verb,
}: Readonly<RecordGroupActivity1Entry>) {
  return (
    <>
      {actor.label} <span className="text-muted-foreground">{verb}</span>
      {subject ? <> {subject}</> : null}
      {preposition ? (
        <>
          {' '}
          <span className="text-muted-foreground">{preposition}</span>
        </>
      ) : null}
      {object ? <> {object}</> : null}
    </>
  )
}

/** The activity feed of a record: a `RecordGroup` with one `RecordGroupItem` per entry, led by the actor avatar or a robot `IconFrame` for system entries, with a sentence and a time. It filters and sorts nothing and never fetches; the consumer passes the visible entries and the filter state. */
export function RecordGroupActivity1({
  entries,
  labels: labelsProp,
  ...props
}: Readonly<RecordGroupActivity1Props>) {
  const labels = { ...defaultRecordGroupActivity1Labels, ...labelsProp }

  return (
    <RecordGroup {...recordGroupShell(props, labels, entries.length)}>
      {entries.map((entry) => (
        <RecordGroupItem
          key={entry.id}
          leading={
            entry.system ? (
              <IconFrame shape="circle" size="xs">
                <RobotIcon aria-hidden="true" />
              </IconFrame>
            ) : (
              <span aria-hidden="true" className="flex">
                <PersonAvatar option={entry.actor} size="sm" />
              </span>
            )
          }
          title={<Sentence {...entry} />}
        >
          <time
            className={recordGroupMetaClassName}
            dateTime={entry.at}
            title={entry.atTitle}
          >
            {entry.atLabel}
          </time>
        </RecordGroupItem>
      ))}
    </RecordGroup>
  )
}
