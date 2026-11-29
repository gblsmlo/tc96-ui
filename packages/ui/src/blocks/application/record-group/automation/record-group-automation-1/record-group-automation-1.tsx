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
  icon: Icon
  id: string
  label: string
}

export type RecordGroupAutomation1Labels = RecordGroupBlockLabels

export interface RecordGroupAutomation1Props extends RecordGroupBlockProps {
  labels?: Partial<RecordGroupAutomation1Labels>
  onRun: (id: string) => void
  runningId?: string | null
  triggers: readonly RecordGroupAutomation1Trigger[]
}

export const defaultRecordGroupAutomation1Labels: RecordGroupAutomation1Labels =
  {
    ...defaultRecordGroupBlockLabels,
    empty: 'No actions yet',
    loading: 'Loading actions',
    title: 'Actions',
  }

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
