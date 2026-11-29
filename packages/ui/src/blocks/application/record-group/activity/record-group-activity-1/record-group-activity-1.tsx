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
  actor: PersonPropertyOption
  at: string
  atLabel: string
  atTitle?: string
  id: string
  object?: string
  preposition?: string
  subject?: string
  system?: boolean
  verb: string
}

export type RecordGroupActivity1Labels = RecordGroupBlockLabels

export interface RecordGroupActivity1Props extends RecordGroupBlockProps {
  entries: readonly RecordGroupActivity1Entry[]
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
