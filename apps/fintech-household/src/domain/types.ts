/** `YYYY-MM-DD`. */
export type Day = string
/** `YYYY-MM`. */
export type Month = string
/** Integer cents. */
export type Cents = number

export type OrganizationKind = 'family' | 'solo'
export type WorkspaceKind = 'home' | 'separate'
export type Role = 'member' | 'owner' | 'viewer'

export interface Person {
  email: string
  id: string
  /** Day the month starts in the separate workspaces of this person, 1 to 28. */
  monthStartDay: number
  name: string
}

export interface Organization {
  id: string
  kind: OrganizationKind
  name: string
}

export interface Member {
  organizationId: string
  personId: string
  role: Role
}

export type InviteStatus = 'accepted' | 'expired' | 'pending' | 'revoked'

export interface Invite {
  email: string
  expiresOn: Day
  id: string
  invitedById: string
  organizationId: string
  role: Exclude<Role, 'owner'>
  sentOn: Day
  /** `expired` is derived from `expiresOn` and never stored. */
  status: Exclude<InviteStatus, 'expired'>
}

export type SplitMode = 'equal' | 'income'

/** How the home divides its expenses. */
export interface Split {
  mode: SplitMode
  shares: { incomeCents: Cents; personId: string }[]
}

export interface Workspace {
  id: string
  kind: WorkspaceKind
  /** Only for the home; a separate workspace follows `Person.monthStartDay`. */
  monthStartDay: number | null
  name: string
  organizationId: string
  /** The person of a separate workspace; null for the home. */
  ownerId: string | null
  /** Only for the home. */
  split: Split | null
}

export type AccountType = 'cash' | 'checking' | 'investment' | 'savings'

export interface Account {
  archived: boolean
  id: string
  institution: string | null
  name: string
  openingBalanceCents: Cents
  type: AccountType
  workspaceId: string
}

export interface Card {
  archived: boolean
  brand: string
  /** 1 to 28. A purchase on this day is already in the next invoice. */
  closingDay: number
  /** 1 to 28. */
  dueDay: number
  id: string
  lastFour: string
  limitCents: Cents
  name: string
  /** The account suggested to pay the invoice. */
  payingAccountId: string
  workspaceId: string
}

export type CategoryDirection = 'expense' | 'income'

export interface Category {
  archived: boolean
  direction: CategoryDirection
  id: string
  name: string
  parentId: string | null
  workspaceId: string
}

export interface Tag {
  colorClassName: string
  id: string
  name: string
  workspaceId: string
}

export type TransactionKind =
  'expense' | 'income' | 'invoice_payment' | 'transfer'
export type TransactionStatus = 'expected' | 'settled'

export interface Transaction {
  /**
   * The account that receives or pays; null for a purchase on a card, and for
   * an expense a person paid with their own money.
   */
  accountId: string | null
  /** Always positive; `kind` gives the direction. */
  amountCents: Cents
  /** The card of a purchase, or the one an invoice payment pays. */
  cardId: string | null
  categoryId: string | null
  /** The account that receives a transfer. */
  counterpartAccountId: string | null
  /** The day it happened, or the day it is due while expected. */
  date: Day
  /** The entry that made it: installments and repetitions share one. */
  entryId: string
  id: string
  installment: { count: number; number: number } | null
  /** Only for an invoice payment: the invoice it pays. */
  invoiceMonth: Month | null
  kind: TransactionKind
  notes: string
  /** Who paid with their own money; null for the joint money. */
  paidById: string | null
  recurring: boolean
  /** A purchase on a card is always settled: what is due is the invoice. */
  status: TransactionStatus
  tagIds: string[]
  title: string
  workspaceId: string
}

export type EntryRepeat =
  | { count: number; type: 'installments' }
  | { count: number; type: 'monthly' }
  | { type: 'once' }

/** What the person fills in; it becomes one or more transactions. */
export interface NewEntry {
  accountId: string | null
  /** The total of the entry: installments divide it, repetitions repeat it. */
  amountCents: Cents
  cardId: string | null
  categoryId: string | null
  date: Day
  kind: 'expense' | 'income'
  notes: string
  paidById: string | null
  repeat: EntryRepeat
  status: TransactionStatus
  tagIds: string[]
  title: string
}

export interface FinancialMonth {
  /** Last day, included. */
  end: Day
  month: Month
  start: Day
}

export type InvoiceStatus =
  'closed' | 'future' | 'open' | 'overdue' | 'paid' | 'partial'

export interface Invoice {
  cardId: string
  closesOn: Day
  dueOn: Day
  /** The month it closes in. */
  month: Month
  paidCents: Cents
  payments: Transaction[]
  /** First day whose purchases enter it. */
  periodStart: Day
  purchases: Transaction[]
  /** What is left to pay, never negative. */
  remainingCents: Cents
  status: InvoiceStatus
  totalCents: Cents
}

export interface AccountBalance {
  accountId: string
  balanceCents: Cents
  expectedBalanceCents: Cents
}

export interface BudgetLine {
  categoryId: string
  month: Month
  plannedCents: Cents
  workspaceId: string
}

export type BudgetStatus = 'ok' | 'over' | 'warning'

export interface BudgetProgress {
  /** Settled in the month, subcategories included. */
  actualCents: Cents
  categoryId: string
  direction: CategoryDirection
  /** Expected in the month and not settled yet. */
  expectedCents: Cents
  plannedCents: Cents
  /** Planned less actual; negative when over. */
  remainingCents: Cents
  /** Always `ok` for an income. */
  status: BudgetStatus
}

export interface Contribution {
  accountId: string
  amountCents: Cents
  date: Day
  /** The month whose closing made it; null when a person made it. */
  fromClosingMonth: Month | null
  id: string
  personId: string
}

export interface Goal {
  contributions: Contribution[]
  dueOn: Day
  id: string
  name: string
  targetCents: Cents
  workspaceId: string
}

export type GoalStatus = 'active' | 'late' | 'reached'

export interface GoalProgress {
  /** Zero when reached; the whole rest when late. */
  monthlyNeededCents: Cents
  remainingCents: Cents
  savedCents: Cents
  status: GoalStatus
}

export type ClosingIssue =
  | { count: number; type: 'expected' }
  | { count: number; type: 'uncategorized' }
  | { cardId: string; month: Month; type: 'unpaid_invoice' }
  | { endsOn: Day; type: 'not_ended' }

export type SurplusDestination =
  { goalId: string; type: 'goal' } | { type: 'keep' }

export interface SettlementPayment {
  amountCents: Cents
  fromId: string
  toId: string
}

export interface Settlement {
  members: {
    paidCents: Cents
    personId: string
    shareCents: Cents
  }[]
  mode: SplitMode
  payments: SettlementPayment[]
  totalCents: Cents
}

export interface MonthSummary {
  expenseCents: Cents
  incomeCents: Cents
  /** Income less expense. */
  surplusCents: Cents
}

export interface Closing {
  closedById: string
  closedOn: Day
  destination: SurplusDestination
  /** The last day it locks. Stored, so a new start day never moves what is locked. */
  end: Day
  month: Month
  settlement: Settlement | null
  /** The first day it locks. */
  start: Day
  summary: MonthSummary
  workspaceId: string
}

export type NotificationEvent =
  | 'bill_due'
  | 'budget_over'
  | 'budget_warning'
  | 'goal_reached'
  | 'invite_accepted'
  | 'invoice_closed'
  | 'invoice_due'
  | 'month_ready'

export interface Notification {
  /** ISO instant. */
  createdAt: string
  description: string
  event: NotificationEvent
  /** The page it opens, as a path of the app. */
  href: string
  id: string
  personId: string
  read: boolean
  title: string
  workspaceId: string
}

export type NotificationChannel = 'app' | 'email' | 'push'

export type NotificationPreferences = Record<
  NotificationEvent,
  Record<NotificationChannel, boolean>
>

/** What `GET /api/session` answers. */
export interface Session {
  members: (Person & { role: Role })[]
  organization: Organization
  person: Person
  role: Role
  today: Day
  workspaceId: string
  /** Only those the person may open. */
  workspaces: Workspace[]
}
