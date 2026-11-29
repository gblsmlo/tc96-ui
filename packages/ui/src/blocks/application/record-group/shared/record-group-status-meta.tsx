import { RecordStatusBadge } from '@tc96/ui/patterns/records/group/composition/record-status-badge/record-status-badge'
import type { ReactNode } from 'react'
import { recordGroupMetaClassName } from './classes'
import { type RecordGroupTone, recordGroupToneColor } from './tone'

export interface RecordGroupStatusMetaProps {
  children?: ReactNode
  status?: { label: string; tone: RecordGroupTone }
}

export function RecordGroupStatusMeta({
  children,
  status,
}: Readonly<RecordGroupStatusMetaProps>) {
  return (
    <span className="flex min-w-0 items-center justify-end gap-2">
      {children ? (
        <span className={recordGroupMetaClassName}>{children}</span>
      ) : null}
      {status ? (
        <RecordStatusBadge color={recordGroupToneColor(status.tone)}>
          {status.label}
        </RecordStatusBadge>
      ) : null}
    </span>
  )
}
