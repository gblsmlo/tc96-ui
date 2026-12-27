import { RecordGroup } from '@tc96/patterns/record-group/composition/record-group/record-group'
import type { ReactNode } from 'react'
import type { RecordSingleAlert } from './types'

interface RecordSingleAlertGroupProps {
  alert?: RecordSingleAlert
  children: ReactNode
  title: string
}

/** A closed group whose warning stays on screen, beside the title; its children are an untitled `RecordGroupView`. */
export function RecordSingleAlertGroup({
  alert,
  children,
  title,
}: Readonly<RecordSingleAlertGroupProps>) {
  return (
    <RecordGroup
      count={alert?.label}
      defaultOpen={false}
      title={title}
      variant="card"
    >
      {children}
    </RecordGroup>
  )
}
