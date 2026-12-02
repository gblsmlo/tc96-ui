import type { ReactNode } from 'react'

/** The statuses a row can show. */
export const recordStatuses = [
  'pending',
  'running',
  'done',
  'skipped',
  'failed',
] as const

export type RecordStatus = (typeof recordStatuses)[number]

export interface RecordStatusListProps {
  /** The `RecordStatusItem` rows of the list. */
  children?: ReactNode
  /** Extra classes for the wrapper of the list and its announcer. */
  className?: string
  /** Accessible name of the list. */
  label: string
}

export interface RecordStatusItemProps {
  /** Content at the end of the row, such as a retry or open button. */
  action?: ReactNode
  /** Text the list reads aloud when `status` changes; a change without it is silent. */
  announcement?: string
  /** Extra classes for the row. */
  className?: string
  /** Secondary text after the title. */
  detail?: ReactNode
  /** Progress of the work the row stands for. */
  status: RecordStatus
  /** Name of the work the row stands for. */
  title: ReactNode
}
