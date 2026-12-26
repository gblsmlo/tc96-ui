import type { RecordDialogProps } from '@tc96/patterns/record-dialog/core'
import type { ReactNode } from 'react'

/** A category offered for the expense. */
export interface RecordDialogFinance8Category {
  /** Icon shown before the name, in the primary color of the theme. */
  icon?: ReactNode
  /** Stable key of the category. */
  id: string
  /** Name of the category. */
  label: string
}

/** The people who share the expenses of the house, by their agreement. */
export interface RecordDialogFinance8House {
  /** People with the part each one pays, in percent. */
  people: readonly Readonly<{ id: string; label: string; percent: number }>[]
  /** `id` of the person who notes the expense. */
  selfId: string
}

/** What `onCreate` receives. */
export interface RecordDialogFinance8Values {
  /** Amount in integer cents. */
  amountCents: number
  categoryId: string
  /** Whether the expense is of the house; always `false` without `house`. */
  shared: boolean
}

/** Texts of `RecordDialogFinance8`; every key has an English default. */
export interface RecordDialogFinance8Labels {
  /** Name of the amount field. */
  amount: string
  cancel: string
  /** Question over the categories. */
  category: string
  close: string
  /** Text of the alert when the save fails. */
  error: string
  /** Answer for an expense of the house. */
  house: string
  /** What is still free after the expense; `{amount}` is that amount. */
  left: string
  /** Answer for an expense of the person. */
  mine: string
  /** Text when the expense passes what is free; `{amount}` is by how much. */
  over: string
  /** Question over whose expense it is. */
  owner: string
  /** Part of one person of the house; `{name}` and `{amount}` are of that person. */
  part: string
  submit: string
  submitting: string
  title: string
}

/** Props of `RecordDialogFinance8`. */
export interface RecordDialogFinance8Props extends Pick<
  RecordDialogProps,
  'onOpenChange' | 'open'
> {
  /** Categories in display order; a handful, the ones used the most first. */
  categories: readonly RecordDialogFinance8Category[]
  /** ISO currency code of the amounts. Defaults to `BRL`. */
  currency?: string
  /** Values the dialog opens with. */
  defaultValues?: Partial<RecordDialogFinance8Values>
  /** What the person has free to spend before this expense, in cents; only their part of a shared expense leaves it. Without it nothing is answered under the amount. */
  freeCents?: number
  /** The house of the person; with it the dialog also asks whose expense it is. */
  house?: RecordDialogFinance8House
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<RecordDialogFinance8Labels>
  /** Language of the amounts. Defaults to `en-US`. */
  locale?: string
  /** Called on submit; `true` accepts the save, `false`, a rejection or a throw keeps the dialog open. */
  onCreate: (values: RecordDialogFinance8Values) => boolean | Promise<boolean>
}
