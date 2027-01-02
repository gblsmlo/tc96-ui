import type { RecordDialogProps } from '@tc96/patterns/records/record-dialog/core'
import type { SchemaDialogProps } from '../../shared/record-dialog/schema-dialog-props'
import type { RecordDialogFinance9Schema } from './record-dialog-finance-9-schema-ui'

/** How the house splits its expenses. */
export type RecordDialogFinance9Mode = 'custom' | 'equal' | 'income'

/** A person who shares the expenses of the house. */
export interface RecordDialogFinance9Person {
  id: string
  /** Monthly income in cents, when the app already knows it. */
  incomeCents?: number
  label: string
  /** Part the person pays now, in percent. */
  percent?: number
}

/** What `onSave` receives. */
export interface RecordDialogFinance9Values {
  mode: RecordDialogFinance9Mode
  /** Part of each person in whole percent, by `id`; the parts add up to 100. */
  percents: Readonly<Record<string, number>>
}

/** Texts of `RecordDialogFinance9` outside the schema; every key has an English default. */
export interface RecordDialogFinance9Labels {
  /** Name of the income field of a person; `{name}` is the person. */
  incomeOf: string
  /** Notice when the parts are under 100; `{percent}` is what is missing. */
  missing: string
  /** Notice when the parts are over 100; `{percent}` is by how much. */
  over: string
  /** Name of the part field of a person; `{name}` is the person. */
  percentOf: string
  /** Heading of the answer; `{amount}` is a hundred in the currency. */
  result: string
}

export interface RecordDialogFinance9Props
  extends
    Pick<RecordDialogProps, 'onOpenChange' | 'open'>,
    Pick<
      SchemaDialogProps<RecordDialogFinance9Schema>,
      'className' | 'displayLabels' | 'schema' | 'texts' | 'titleAncestor'
    > {
  /** ISO currency code of the amounts. Defaults to `BRL`. */
  currency?: string
  /** The way that starts picked. Defaults to `equal`. */
  defaultMode?: RecordDialogFinance9Mode
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<RecordDialogFinance9Labels>
  /** Language of the amounts. Defaults to `en-US`. */
  locale?: string
  /** Called on submit; a rejection shows its message and keeps the dialog open. The incomes are not part of it. */
  onSave: (values: RecordDialogFinance9Values) => void | Promise<void>
  /** People who share the expenses; each one adds an income row and a part row to the schema. */
  people: readonly RecordDialogFinance9Person[]
}
