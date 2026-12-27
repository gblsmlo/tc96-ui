import type { ChecklistGroupProps } from '@tc96/patterns/checklist/core'
import type {
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleTasks1Schemas } from './schema-ui'

/** The sub-tasks and their handlers, as `ChecklistGroup` takes them. */
export type RecordSingleTasks1Subtasks = Omit<
  ChecklistGroupProps,
  'locale' | 'readOnly' | 'timeZone'
>

/** Props of `RecordSingleTasks1`. */
export interface RecordSingleTasks1Props extends RecordSingleProps<RecordSingleTasks1Schemas> {
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleTasks1Schemas>
  /** The sub-tasks and their handlers; without it the page has no sub-tasks. */
  subtasks?: RecordSingleTasks1Subtasks
}
