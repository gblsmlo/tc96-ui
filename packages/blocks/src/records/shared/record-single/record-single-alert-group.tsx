import { RecordGroup } from '@tc96/patterns/record-group/composition/record-group/record-group'
import { RecordGroupAction } from '@tc96/patterns/record-group/composition/record-group-action/record-group-action'
import type { ReactNode } from 'react'
import type { RecordSingleAlert } from './types'

interface RecordSingleAlertGroupProps {
  alert?: RecordSingleAlert
  children: ReactNode
  onViewAll?: () => void
  title: string
  viewAllLabel: string
}

/** A closed group whose warning stays on screen, beside the title; its children are an untitled `RecordGroupView`. */
export function RecordSingleAlertGroup({
  alert,
  children,
  onViewAll,
  title,
  viewAllLabel,
}: Readonly<RecordSingleAlertGroupProps>) {
  return (
    <RecordGroup
      actions={
        onViewAll ? (
          <RecordGroupAction label={viewAllLabel} onClick={onViewAll} />
        ) : undefined
      }
      count={alert?.label}
      defaultOpen={false}
      title={title}
      variant="card"
    >
      {children}
    </RecordGroup>
  )
}
