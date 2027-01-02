import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import type { SchemaDialogProps } from '../../shared/record-dialog/schema-dialog-props'
import type { RecordDialogFinance8Schema } from './record-dialog-finance-8-schema-ui'

export type RecordDialogFinance8Values<
  S extends RecordDialogDefinition = RecordDialogFinance8Schema,
> = RecordDialogValue<S>

/** The people who share the expenses of the house, by their agreement. */
export interface RecordDialogFinance8House {
  /** People with the part each one pays, in percent. */
  people: readonly Readonly<{ id: string; label: string; percent: number }>[]
  /** `id` of the person who notes the expense. */
  selfId: string
}

/** Texts of `RecordDialogFinance8` outside the schema; every key has an English default. */
export interface RecordDialogFinance8Labels {
  /** What is still free after the expense; `{amount}` is that amount. */
  left: string
  /** Text when the expense passes what is free; `{amount}` is by how much. */
  over: string
  /** Part of one person of the house; `{name}` and `{amount}` are of that person. */
  part: string
}

export type RecordDialogFinance8Props<
  S extends RecordDialogDefinition = RecordDialogFinance8Schema,
> = Omit<SchemaDialogProps<S>, 'today'> & {
  /** What the person has free to spend before this expense, in cents; only their part of a shared expense leaves it. Without it nothing is answered under the amount. */
  freeCents?: number
  /** The house of the person; without it the dialog does not ask whose expense it is, and `owner` is `mine`. */
  house?: RecordDialogFinance8House
  labels?: Partial<RecordDialogFinance8Labels>
}
