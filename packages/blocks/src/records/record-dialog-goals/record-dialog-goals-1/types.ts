import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/record-dialog/core'
import type { SchemaDialogProps } from '../../shared/record-dialog/schema-dialog-props'
import type { RecordDialogGoals1Schema } from './record-dialog-goals-1-schema-ui'

/** Texts of `RecordDialogGoals1` outside the schema; every key has an English default. */
export interface RecordDialogGoals1Labels {
  /** What to put aside; `{amount}` is the month, `{count}` the months. */
  answer: string
  /** Notice when the month fits in the money free; `{free}` is that money. */
  fits: string
  /** Notice when the month does not fit; `{amount}` is what is missing and `{free}` the money free. */
  over: string
  /** Message under a date that is not after this month. */
  past: string
  /** Heading of the answer. */
  result: string
  /** What the goal already has; `{amount}` is the amount. */
  saved: string
}

export type RecordDialogGoals1Values<
  S extends RecordDialogDefinition = RecordDialogGoals1Schema,
> = RecordDialogValue<S>

export type RecordDialogGoals1Props<
  S extends RecordDialogDefinition = RecordDialogGoals1Schema,
> = SchemaDialogProps<S> & {
  /** ISO currency code of the answers. Defaults to `BRL`, as the schema. */
  currency?: string
  /** Money usually free in a month, in cents; the answer is compared with it. */
  freeCents?: number
  labels?: Partial<RecordDialogGoals1Labels>
  /** What is already put aside for the goal, in cents. Defaults to 0. */
  savedCents?: number
}
