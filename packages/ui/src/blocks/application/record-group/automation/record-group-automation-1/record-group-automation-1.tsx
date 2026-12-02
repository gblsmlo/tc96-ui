'use client'

import type { Icon } from '@phosphor-icons/react'
import { IconFrame } from '@tc96/ui/icon-frame'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupLink } from '@tc96/ui/patterns/records/group/composition/record-group-link/record-group-link'
import { defaultRecordGroupBlockLabels } from '../../shared/labels'
import { recordGroupShell } from '../../shared/record-group-shell'
import type {
  RecordGroupBlockLabels,
  RecordGroupBlockProps,
} from '../../shared/types'

export interface RecordGroupAutomation1Trigger {
  /** Phosphor icon of the trigger. */
  icon: Icon
  /** Stable id of the trigger, reported by `onRun`. */
  id: string
  /** Text of the row. */
  label: string
}

export type RecordGroupAutomation1Labels = RecordGroupBlockLabels

export interface RecordGroupAutomation1Props extends RecordGroupBlockProps {
  /** Overrides for the default English labels. */
  labels?: Partial<RecordGroupAutomation1Labels>
  /** Called with the trigger id when a row is pressed. */
  onRun: (id: string) => void
  /** Id of the trigger being run; its row gets `aria-busy`. */
  runningId?: string | null
  /** Triggers to list. */
  triggers: readonly RecordGroupAutomation1Trigger[]
}

export const defaultRecordGroupAutomation1Labels: RecordGroupAutomation1Labels =
  {
    ...defaultRecordGroupBlockLabels,
    empty: 'No actions yet',
    loading: 'Loading actions',
    title: 'Actions',
  }

/** The commands of a record: a `RecordGroup` with one `RecordGroupLink` button per trigger, led by a circular `IconFrame`. The consumer runs the command and reports it with `runningId`; the block runs nothing itself. */
export function RecordGroupAutomation1({
  labels: labelsProp,
  onRun,
  runningId = null,
  triggers,
  ...props
}: Readonly<RecordGroupAutomation1Props>) {
  const labels = { ...defaultRecordGroupAutomation1Labels, ...labelsProp }

  return (
    <RecordGroup {...recordGroupShell(props, labels, triggers.length)}>
      {triggers.map(({ icon: TriggerIcon, id, label }) => (
        <RecordGroupLink
          aria-busy={runningId === id}
          key={id}
          leading={
            <IconFrame shape="circle" size="xs">
              <TriggerIcon aria-hidden="true" />
            </IconFrame>
          }
          onClick={() => onRun(id)}
          render={<button type="button" />}
        >
          {label}
        </RecordGroupLink>
      ))}
    </RecordGroup>
  )
}
