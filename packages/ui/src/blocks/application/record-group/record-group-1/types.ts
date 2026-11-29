import type {
  DatePropertyLabels,
  SchedulePropertyLabels,
  ScheduleValue,
  SelectPropertyLabels,
  TagsPropertyLabels,
} from '@tc96/ui/patterns/properties/core'
import type { RecordGroupVariant } from '@tc96/ui/patterns/records/group/core'

export interface RecordGroup1Value {
  due: string | null
  overdue?: boolean
  schedule: ScheduleValue
}

export type RecordGroup1Changes = Partial<
  Pick<RecordGroup1Value, 'due' | 'schedule'>
>

export type RecordGroup1Field = 'due' | 'reminders' | 'repeat' | 'start'

export interface RecordGroup1Labels {
  date: Partial<DatePropertyLabels>
  fields: Record<RecordGroup1Field, string>
  reminderCount: (count: number) => string
  schedule: Partial<SchedulePropertyLabels>
  select: Partial<SelectPropertyLabels>
  tagPicker: Partial<TagsPropertyLabels>
  title: string
}

export type RecordGroup1LabelsOverride = Partial<
  Omit<RecordGroup1Labels, 'fields'>
> & { fields?: Partial<RecordGroup1Labels['fields']> }

export type RecordGroup1Variant = RecordGroupVariant

export interface RecordGroup1Props {
  className?: string
  collapsible?: boolean
  labels?: RecordGroup1LabelsOverride
  leading?: boolean
  locale?: string
  onValueChange: (changes: RecordGroup1Changes) => void
  timeZone?: string
  today?: Date
  value: RecordGroup1Value
  variant?: RecordGroup1Variant
}
