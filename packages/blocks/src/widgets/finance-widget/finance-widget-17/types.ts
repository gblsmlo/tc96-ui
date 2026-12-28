import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { ComponentProps, ReactNode } from 'react'
import type { WidgetPerson } from '../../shared/types'

/** The vote of one person on the wish. */
export type FinanceWidget17Vote = 'against' | 'for'

/** A person of the house and their vote on the wish. */
export interface FinanceWidget17Voter extends WidgetPerson {
  /** `null` when the person has not voted. */
  vote: FinanceWidget17Vote | null
}

/** The saving that pays for the wish. */
export interface FinanceWidget17Saving {
  /** What the person sets aside a month. */
  monthly: number
  /** Months of saving that pay for the wish at that amount. */
  months: number
}

/** The goal that buying the wish now delays. */
export interface FinanceWidget17Delay {
  /** Name of the goal. */
  goal: string
  /** Months the goal arrives later. */
  months: number
}

/** A text with a form for one and a form for the other counts; `{count}` is the number. */
export interface FinanceWidget17Count {
  one: string
  other: string
}

/** Texts of `FinanceWidget17`; every key has an English default. */
export interface FinanceWidget17Labels extends WidgetLoadLabels {
  /** A vote against buying. */
  against: string
  /** Text of the button that buys. */
  buy: string
  /** Text under the meter when the free money pays for the wish; `{amount}` is what stays free. */
  covered: string
  /** How long the goal is delayed. */
  delay: FinanceWidget17Count
  /** Under the delay; `{goal}` is the name of the goal. */
  delays: string
  /** Text of the button that drops the wish. */
  drop: string
  /** A vote for buying. */
  for: string
  /** Name of the meter and of its amount. */
  free: string
  /** Under the months of saving; `{amount}` is what is set aside a month. */
  monthly: string
  /** How long the saving takes. */
  months: FinanceWidget17Count
  /** In place of the vote of who has not voted. */
  notVoted: string
  /** Text under the meter when the price is above the free money; `{amount}` is what is missing. */
  short: string
  /** Text of the button that turns the wish into a goal. */
  toGoal: string
  /** Accessible name of the list of votes. */
  votes: string
  /** Text of the button that waits. */
  wait: string
  /** Accessible name of the two buttons that vote. */
  yourVote: string
}

/** Props of `FinanceWidget17`. */
export interface FinanceWidget17Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a link. */
  action?: ReactNode
  /** The goal the purchase delays and by how long; the app works it out. */
  delay?: FinanceWidget17Delay
  /** Intl formatting options for the amounts. Defaults to a currency with no cents. */
  format?: AmountFormatOptions
  /** The free money of the month, what is left after the bills and the goals. */
  free: number
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<FinanceWidget17Labels>
  /** Name of the wish. */
  name: string
  /** Called to buy the wish; without it there is no button. */
  onBuy?: () => void
  /** Called to drop the wish; without it there is no button. */
  onDrop?: () => void
  /** Called to turn the wish into a goal; without it there is no button. */
  onTurnIntoGoal?: () => void
  /** Called with the vote of the person named by `voterId`, `null` when they take it back; without it nobody votes on the card. */
  onVote?: (vote: FinanceWidget17Vote | null) => void
  /** Called to leave the decision for later; without it there is no button. */
  onWait?: () => void
  /** Price of the wish. */
  price: number
  /** The months of saving that pay for the wish; the app works them out. */
  saving?: FinanceWidget17Saving
  /** Card heading, the question the card asks; also names the card region. */
  title: ReactNode
  /** `id` of the person on screen among `voters`; their row holds the buttons that vote. */
  voterId?: string
  /** The people of the house and the vote of each one. */
  voters?: readonly FinanceWidget17Voter[]
}
