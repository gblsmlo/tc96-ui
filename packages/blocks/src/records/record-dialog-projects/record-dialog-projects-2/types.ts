import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/record-dialog/core'
import type { SchemaDialogProps } from '../../shared/record-dialog/schema-dialog-props'
import type { RecordDialogProjects2Schema } from './record-dialog-projects-2-schema-ui'

/** Something with a date that depends on the project. */
export interface ProjectDateDependent {
  /** What happens to it, such as `Starts on Mar 2`. */
  detail: string
  id: string
  label: string
}

/** Texts of `RecordDialogProjects2` outside the schema; every key has an English default. */
export interface RecordDialogProjects2Labels {
  /** Name of the list of what depends on the date. */
  affected: string
  /** The date of today's plan; `{date}` is the date. */
  current: string
  /** How much the date moves earlier, by plural form; `{count}` is the number of days. */
  earlier: Readonly<{ one: string; other: string }>
  /** How much the date moves later, by plural form; `{count}` is the number of days. */
  later: Readonly<{ one: string; other: string }>
  /** How many times the date moved before, by plural form; `{count}` is the number. */
  moves: Readonly<{ one: string; other: string }>
  /** Heading of what the new date causes. */
  result: string
  /** Message under the date when it is the one of the plan. */
  same: string
}

export type RecordDialogProjects2Values<
  S extends RecordDialogDefinition = RecordDialogProjects2Schema,
> = RecordDialogValue<S>

export type RecordDialogProjects2Props<
  S extends RecordDialogDefinition = RecordDialogProjects2Schema,
> = SchemaDialogProps<S> & {
  /** What depends on the date. */
  affected?: readonly ProjectDateDependent[]
  /** The target date of the plan, as `YYYY-MM-DD`. */
  currentOn: string
  labels?: Partial<RecordDialogProjects2Labels>
  /** How many times the date moved before. Defaults to 0. */
  moves?: number
}
