import type { ChecklistGroupProps } from '@tc96/patterns/checklist/core'
import type {
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleTask1Schemas } from './schema-ui'

/** The sub-tasks and their handlers, as `ChecklistGroup` takes them. */
export type RecordSingleTask1Subtasks = Omit<
  ChecklistGroupProps,
  'locale' | 'readOnly' | 'timeZone'
>

/** Props of `RecordSingleTask1`. */
export interface RecordSingleTask1Props extends RecordSingleProps<RecordSingleTask1Schemas> {
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleTask1Schemas>
  /** The sub-tasks and their handlers; without it the page has no sub-tasks. */
  subtasks?: RecordSingleTask1Subtasks
}
