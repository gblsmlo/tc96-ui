import type { SchemaDialogProps } from '../../shared/record-dialog/schema-dialog-props'
import type { RecordDialogGoals2Schema } from './record-dialog-goals-2-schema-ui'

/** A goal that can receive part of the money. */
export interface SplitGoal {
  id: string
  label: string
  /** Amount put aside in each month, in cents: the goal ends earlier by what it receives. */
  monthlyCents: number
  /** What the goal still needs, in cents. */
  remainingCents: number
}

/** The values `onCreate` receives, in integer cents. */
export interface GoalSplit {
  amountCents: number
  /** What no goal received, kept as a cushion. */
  cushionCents: number
  /** Only the goals that received something. */
  shares: readonly { cents: number; goalId: string }[]
}

/** Texts of `RecordDialogGoals2`; every key has an English default. */
export interface RecordDialogGoals2Labels {
  /** Notice of the bills still open; `{amount}` is their sum. */
  bills: string
  /** Name of what stays out of the goals. */
  cushion: string
  /** When a goal ends with its part; `{date}` is the month. */
  ends: string
  /** What a goal needs; `{amount}` is the amount. */
  needs: string
  /** Notice when the parts are more than the amount; `{amount}` is by how much. */
  over: string
  /** Heading of the goals. */
  parts: string
  /** When a goal is complete with its part. */
  ready: string
}

export type RecordDialogGoals2Props = Omit<
  SchemaDialogProps<RecordDialogGoals2Schema>,
  'dirty' | 'onCreate' | 'submitDisabled'
> & {
  /** ISO currency code of the parts. Defaults to `BRL`, as the schema. */
  currency?: string
  /** The goals, in display order. */
  goals: readonly SplitGoal[]
  labels?: Partial<RecordDialogGoals2Labels>
  /** Called with the split when the user submits it; a rejection shows its message in the dialog. */
  onCreate: (split: GoalSplit) => void | Promise<void>
  /** Sum of the bills still open, in cents: the dialog says so before the money goes to a goal. */
  openBillsCents?: number
}
