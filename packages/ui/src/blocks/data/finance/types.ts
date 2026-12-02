import type { AccountType } from '@tc96/ui/lib/vocabulary'
import type { CollectionPaginationButtonLabels } from '@tc96/ui/patterns/collection-pagination/components/collection-pagination'
import type {
  DataCollectionFormatProps,
  DataCollectionLoadLabels,
  DataCollectionLoadProps,
  DataCollectionPerson,
  DataCollectionSavedView,
  DataCollectionSavedViewLabels,
  DataCollectionSettingsToolbarLabels,
} from '../shared/collection/types'

export type FinanceContext =
  | 'clientMoney'
  | 'entries'
  | 'payments'
  | 'receivables'
  | 'statement'

export type FinanceGroupBy = 'case' | 'client' | 'kind' | 'owner' | 'stage'

export type FinanceTone = 'danger' | 'neutral' | 'warning'

export type FinanceDirection = 'in' | 'none' | 'out'

export type FinancePerson = DataCollectionPerson

export type FinanceSavedView = DataCollectionSavedView

export interface FinanceOption {
  id: string
  label: string
}

export type FinanceAccountType = AccountType

export interface FinanceAccount extends FinanceOption {
  type: FinanceAccountType
}

export interface FinanceCategory extends FinanceOption {
  direction?: 'expense' | 'income'
}

export interface FinanceToneText {
  label: string
  tone: FinanceTone
}

export interface FinanceRecordBase {
  id: string
  title: string
}

export type FinanceEntryKind =
  | 'client_money_in'
  | 'client_money_out'
  | 'expense'
  | 'expense_reimbursement'
  | 'fee'
  | 'other_income'
  | 'transfer'

export type FinanceEntryType = 'expense' | 'income' | 'transfer'

export type FinanceFeeType = 'contractual' | 'success' | 'sucumbencia'

export type FinanceSituation =
  | 'canceled'
  | 'open'
  | 'overdue'
  | 'renegotiated'
  | 'settled'

export interface FinanceEntry extends FinanceRecordBase {
  accountId: string | null
  amountCents: number
  canEdit?: boolean
  canEditAmount?: boolean
  canEditDue?: boolean
  canEditStatus?: boolean
  canSettle?: boolean
  caseId: string | null
  categoryId: string | null
  clientId: string | null
  counterpartAccountId?: string | null
  dueOn: string
  feeType: FinanceFeeType | null
  kind: FinanceEntryKind
  ownerId: string | null
  situation: FinanceSituation
  updatedAt?: string
}

export type FinanceEntryColumnId =
  | 'account'
  | 'amount'
  | 'case'
  | 'category'
  | 'client'
  | 'due'
  | 'feeType'
  | 'kind'
  | 'owner'
  | 'situation'
  | 'title'

export type FinanceEntryView = 'all' | 'payable' | 'receivable'

export type FinanceEntrySort = 'amount' | 'client' | 'due' | 'updated'

export type FinanceChargeStatus =
  | 'active'
  | 'amount_mismatch'
  | 'canceled'
  | 'paid'
  | 'paid_after_cancel'

export type FinanceChargeAction = 'issue' | 'reissue'

export interface FinanceReceivable extends FinanceRecordBase {
  amountCents: number
  canContact: boolean
  canEditStatus?: boolean
  charge: FinanceChargeStatus | null
  chargeAction: FinanceChargeAction | null
  chargeFailedOn: string | null
  due: FinanceToneText
  installment: string
  lastContact: string
}

export type FinanceReceivableColumnId =
  | 'amount'
  | 'charge'
  | 'due'
  | 'installment'
  | 'lastContact'
  | 'title'

export type FinanceReceivableView = 'all'

export type FinanceReceivableSort = 'amount' | 'due'

export type FinanceStatementLineKind =
  | 'opening'
  | 'reversal'
  | 'settlement'
  | 'transfer_in'
  | 'transfer_out'

export interface FinanceStatementLine extends FinanceRecordBase {
  amountCents: number
  balanceCents: number
  category: string | null
  counterpartAccount: string | null
  counterpartAccountType?: FinanceAccountType | null
  day: string
  entryId: string | null
  kind: FinanceStatementLineKind
  reason: string | null
}

export type FinanceStatementColumnId =
  | 'amount'
  | 'balance'
  | 'category'
  | 'counterpartAccount'
  | 'day'
  | 'kind'
  | 'reason'
  | 'title'

export type FinanceStatementView = 'all'

export type FinanceStatementSort = never

export interface FinanceClientBalance extends FinanceRecordBase {
  balanceCents: number
}

export type FinanceClientMoneyColumnId = 'balance' | 'title'

export type FinanceClientMoneyView = 'all'

export type FinanceClientMoneySort = 'balance' | 'title'

export type FinancePaymentStatus = 'failed' | 'pending' | 'refunded' | 'settled'

export type FinancePaymentMethod = 'boleto' | 'card' | 'pix'

export interface FinancePayment extends FinanceRecordBase {
  amountCents: number
  canEditStatus?: boolean
  client: string
  lastFour: string | null
  method: FinancePaymentMethod
  occurredAt: string
  status: FinancePaymentStatus
}

export type FinancePaymentColumnId =
  | 'amount'
  | 'client'
  | 'date'
  | 'method'
  | 'status'
  | 'title'

export type FinancePaymentView = 'all'

export type FinancePaymentSort = 'amount' | 'client' | 'date'

export interface FinanceContextLabels<
  TColumn extends string,
  TView extends string,
  TSort extends string,
> {
  columns: Record<TColumn, string>
  create: string
  empty: Record<TView, string>
  emptyGroup: string
  errorTitle: string
  export: string
  loading: string
  noResult: Record<TView, string>
  openRecord: (title: string) => string
  pagination: string
  selectAll: string
  selectionActions: string
  sorts: Record<TSort, string>
  title: string
  toolbar: string
  viewCountName: (label: string, count: number) => string
  views: Record<TView, string>
}

export interface FinanceContextLabelMap {
  clientMoney: FinanceContextLabels<
    FinanceClientMoneyColumnId,
    FinanceClientMoneyView,
    FinanceClientMoneySort
  >
  entries: FinanceContextLabels<
    FinanceEntryColumnId,
    FinanceEntryView,
    FinanceEntrySort
  >
  payments: FinanceContextLabels<
    FinancePaymentColumnId,
    FinancePaymentView,
    FinancePaymentSort
  >
  receivables: FinanceContextLabels<
    FinanceReceivableColumnId,
    FinanceReceivableView,
    FinanceReceivableSort
  >
  statement: FinanceContextLabels<
    FinanceStatementColumnId,
    FinanceStatementView,
    FinanceStatementSort
  >
}

export interface FinanceLabels
  extends Omit<DataCollectionLoadLabels, 'errorTitle' | 'loading'>,
    Omit<DataCollectionSettingsToolbarLabels, 'title' | 'toolbar'> {
  account: string
  accountWithType: (account: string, type: string) => string
  accountTypes: Record<FinanceAccountType, string>
  actions: string
  allAccounts: string
  allFeeTypes: string
  allKinds: string
  allMethods: string
  allOwners: string
  allPeriods: string
  allStages: string
  allTypes: string
  amountName: (amount: string, direction: FinanceDirection) => string
  assignTo: string
  chargeFailed: (day: string) => string
  chargeStatuses: Record<FinanceChargeStatus, string>
  clearSelection: string
  contact: string
  contexts: FinanceContextLabelMap
  defaultSort: string
  delete: string
  display: string
  exportError: string
  exportRetry: string
  exportSelected: string
  feeType: string
  feeTypes: Record<FinanceFeeType, string>
  filters: string
  flag: string
  group: string
  groupToggle: (group: string, collapsed: boolean) => string
  inflow: string
  issueCharge: string
  kind: string
  kinds: Record<FinanceEntryKind, string>
  markCollected: string
  method: string
  noAccount: string
  noCase: string
  noCategory: string
  noCharge: string
  noClient: string
  noGrouping: string
  noPhone: string
  noValue: string
  outflow: string
  owner: string
  pageRange: (first: number, last: number, total: number) => string
  paginationButtons: CollectionPaginationButtonLabels
  paymentMethods: Record<FinancePaymentMethod, string>
  paymentStatuses: Record<FinancePaymentStatus, string>
  period: string
  refund: string
  reissueCharge: string
  rowActions: (title: string) => string
  savedViews: DataCollectionSavedViewLabels
  savePreference: string
  selectedCount: (count: number) => string
  selectRecord: (title: string) => string
  settle: string
  settleIn: string
  situation: string
  situations: Record<FinanceSituation, string>
  sort: string
  statementKinds: Record<FinanceStatementLineKind, string>
  transferAccounts: (from: string, to: string) => string
  truncated: string
  type: string
  types: Record<FinanceEntryType, string>
  unassigned: string
  viewList: string
  visibleColumns: string
}

type FinanceLabelGroup =
  | 'accountTypes'
  | 'chargeStatuses'
  | 'contexts'
  | 'feeTypes'
  | 'kinds'
  | 'paginationButtons'
  | 'paymentMethods'
  | 'paymentStatuses'
  | 'savedViews'
  | 'situations'
  | 'statementKinds'
  | 'types'

type FinanceContextLabelGroup =
  | 'columns'
  | 'empty'
  | 'noResult'
  | 'sorts'
  | 'views'

export type FinanceContextLabelsOverride<TLabels> = Partial<
  Omit<TLabels, FinanceContextLabelGroup>
> & {
  [TGroup in FinanceContextLabelGroup & keyof TLabels]?: Partial<
    TLabels[TGroup]
  >
}

export type FinanceLabelsOverride = Partial<
  Omit<FinanceLabels, FinanceLabelGroup>
> & {
  [TGroup in Exclude<FinanceLabelGroup, 'contexts'>]?: Partial<
    FinanceLabels[TGroup]
  >
} & {
  contexts?: {
    [TContext in FinanceContext]?: FinanceContextLabelsOverride<
      FinanceContextLabelMap[TContext]
    >
  }
}

export interface FinancePreference<
  TContext extends FinanceContext = FinanceContext,
  TColumn extends string = string,
  TSort extends string = string,
> {
  context: TContext
  groupBy: FinanceGroupBy | null
  sort: TSort | null
  visibleColumns: TColumn[]
}

export interface FinanceBaseProps<
  TContext extends FinanceContext,
  TRecord extends FinanceRecordBase,
  TColumn extends string,
  TView extends string,
  TSort extends string,
  TStage extends string,
> extends DataCollectionFormatProps,
    DataCollectionLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Ids of the collapsed groups; the block keeps them locally when absent. */
  collapsedGroupIds?: string[]
  /** What the block or part is showing: the context of the record. */
  context: TContext
  /** Record count of each view, shown next to the view name. */
  counts?: Partial<Record<TView, number>>
  /** ISO currency code of the amounts, `BRL` by default. */
  currency?: string
  /** Whether a filter or search is active; picks the no-result text instead of the empty one. */
  filtered?: boolean
  /** The grouping of the records; `null` means no grouping. The block keeps it locally when absent. */
  groupBy?: FinanceGroupBy | null
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels?: FinanceLabelsOverride
  /** Called with the collapsed group ids when the user collapses or expands a group. */
  onCollapsedGroupIdsChange?: (groupIds: string[]) => void
  /** Called when the user exports; the action shows only when set. */
  onExport?: () => void
  /** Called with the new grouping when the user changes it. */
  onGroupByChange?: (groupBy: FinanceGroupBy | null) => void
  /** Called with the record the user opens; rows and titles open only when set. */
  onOpen?: (recordId: string) => void
  /** Called with the new owner id, or `null`, when the user changes the owner filter. */
  onOwnerFilterChange?: (ownerId: string | null) => void
  /** Called with the new page when the user changes it. */
  onPageChange?: (page: number) => void
  /** Called when the user chooses to create a saved view; the action shows only when set. */
  onSavedViewCreate?: () => void
  /** Called when the user chooses to delete a saved view; the action shows only when set. */
  onSavedViewDelete?: (savedViewId: string) => void
  /** Called when the user chooses to duplicate a saved view; the action shows only when set. */
  onSavedViewDuplicate?: (savedViewId: string) => void
  /** Called when the user chooses to rename a saved view; the action shows only when set. */
  onSavedViewRename?: (savedViewId: string) => void
  /** Called when the user chooses to select a saved view; the action shows only when set. */
  onSavedViewSelect?: (savedViewId: string) => void
  /** Called when the user chooses to update a saved view; the action shows only when set. */
  onSavedViewUpdate?: () => void
  /** Called with the current settings when the user saves the preference; the action shows only when set. */
  onSavePreference?: (
    preference: FinancePreference<TContext, TColumn, TSort>,
  ) => void
  /** Called with the new sort when the user changes it. */
  onSortChange?: (sort: TSort | null) => void
  /** Called with the record id and the new stage when the user changes it; a board drop calls it and the card moves only when the records change. */
  onStageChange?: (recordId: string, stage: TStage) => void
  /** Called with the new stage filter when the user changes it. */
  onStageFilterChange?: (stages: TStage[]) => void
  /** Called with the new view when the user changes it. */
  onViewChange?: (view: TView) => void
  /** Called with the new visible column ids when the user changes them. */
  onVisibleColumnsChange?: (columns: TColumn[]) => void
  /** Id of the owner the list is filtered by; `null` means every owner. */
  ownerFilter?: string | null
  /** Owner catalog for the Responsável filter and the owner cells. */
  owners?: FinancePerson[]
  /** Shows skeleton rows in the owner catalog while it loads. */
  ownersLoading?: boolean
  /** Current page, starting at 1. */
  page?: number
  /** Number of pages. */
  pageCount?: number
  /** Records per page. */
  pageSize?: number
  /** The records of the current page, already filtered, sorted and in display order. */
  records: TRecord[]
  /** Id of the selected saved view; `null` means a base view. */
  savedViewId?: string | null
  /** The current settings differ from the selected saved view. */
  savedViewModified?: boolean
  /** Saved views listed after the base views. */
  savedViews?: FinanceSavedView[]
  /** Shows skeleton rows in the saved view list while it loads. */
  savedViewsLoading?: boolean
  /** A saved view change is in flight; its actions show a pending state. */
  savedViewsPending?: boolean
  /** The active sort; `null` means the default order. The block keeps it locally when absent. */
  sort?: TSort | null
  /** Stages the list is filtered by; empty means every stage. */
  stageFilter?: TStage[]
  /** Total number of records across every page. */
  total?: number
  /** The selected view. The block keeps it locally when absent. */
  view?: TView
  /** Views the view switcher offers. */
  views?: readonly TView[]
  /** Ids of the visible columns; the title column is always visible. */
  visibleColumns?: readonly TColumn[]
}

export interface FinanceSelectionProps {
  /** Called with the ids of the selected records when the user exports them. */
  onExportSelected?: (recordIds: string[]) => void
  /** Called with the new selection when the user selects records; the select column shows only when set. */
  onSelectedIdsChange?: (recordIds: string[]) => void
  /** Ids of the selected records; the block keeps them locally when absent. */
  selectedIds?: string[]
}

export interface FinanceCreateProps {
  /** Called when the user clicks the primary create action; the action shows only when set. */
  onCreate?: () => void
}

export interface FinanceAccountFilterProps {
  /** Id of the account the list is filtered by; `null` means every account. */
  accountFilter?: string | null
  /** Account catalog for the Conta filter and the account cells. */
  accounts?: FinanceAccount[]
  /** Shows skeleton rows in the account catalog while it loads. */
  accountsLoading?: boolean
  /** Called with the new account filter when the user changes it. */
  onAccountFilterChange?: (accountId: string | null) => void
}

export interface FinanceExtraProps
  extends FinanceAccountFilterProps,
    FinanceCreateProps,
    FinanceSelectionProps {
  /** Case catalog for the Processo filter and the case cells. */
  cases?: FinanceOption[]
  /** Category catalog for the category filter and cells. */
  categories?: FinanceCategory[]
  /** Client catalog for the Cliente filter and the client cells. */
  clients?: FinanceOption[]
  /** The last export failed; the export action shows the error. */
  exportError?: boolean
  /** An export is running; the export action shows its pending state. */
  exporting?: boolean
  /** The active fee type filter; `null` means no filter. */
  feeTypeFilter?: FinanceFeeType | null
  /** The active kind filter. */
  kindFilter?: FinanceEntryKind | null
  /** The active payment method filter; `null` means no filter. */
  methodFilter?: FinancePaymentMethod | null
  /** Called with the new account when it changes. */
  onAccountChange?: (entryId: string, accountId: string | null) => void
  /** Called with the entry id and the new amount in cents when the user edits it. */
  onAmountChange?: (entryId: string, amountCents: number) => void
  /** Called with the ids of the selected records when the user runs the bulk delete action; the action shows only when set. */
  onBulkDelete?: (entryIds: string[]) => void
  /** Called with the ids of the selected records when the user runs the bulk flag action; the action shows only when set. */
  onBulkFlag?: (paymentIds: string[]) => void
  /** Called with the ids of the selected records when the user runs the bulk owner change action; the action shows only when set. */
  onBulkOwnerChange?: (entryIds: string[], ownerId: string) => void
  /** Called with the ids of the selected records when the user runs the bulk refund action; the action shows only when set. */
  onBulkRefund?: (paymentIds: string[]) => void
  /** Called with the ids of the selected records when the user runs the bulk settle action; the action shows only when set. */
  onBulkSettle?: (entryIds: string[], accountId: string) => void
  /** Called with the new category when it changes. */
  onCategoryChange?: (entryId: string, categoryId: string | null) => void
  /** Called with the id of the receivable the user wants to contact the client about. */
  onContact?: (receivableId: string) => void
  /** Called with the new due when it changes. */
  onDueChange?: (entryId: string, dueOn: string) => void
  /** Called when the user exports; the action shows only when set. */
  onExport?: () => void
  /** Called with the new fee type filter when the user changes it. */
  onFeeTypeFilterChange?: (feeType: FinanceFeeType | null) => void
  /** Called with the id of the receivable the user issues a charge for. */
  onIssueCharge?: (receivableId: string) => void
  /** Called with the new kind filter when the user changes it. */
  onKindFilterChange?: (kind: FinanceEntryKind | null) => void
  /** Called with the ids of the receivables the user marks as collected. */
  onMarkCollected?: (receivableIds: string[]) => void
  /** Called with the new method filter when the user changes it. */
  onMethodFilterChange?: (method: FinancePaymentMethod | null) => void
  /** Called with the record id and the new owner id when the user changes it. */
  onOwnerChange?: (entryId: string, ownerId: string) => void
  /** Called with the new period when the user changes it. */
  onPeriodChange?: (periodId: string | null) => void
  /** Called with the id of the receivable the user reissues the charge for. */
  onReissueCharge?: (receivableId: string) => void
  /** Called with the new type filter when the user changes it. */
  onTypeFilterChange?: (type: FinanceEntryType | null) => void
  /** The active period. */
  period?: string | null
  /** Periods the period menu offers. */
  periods?: FinanceOption[]
  /** The list was cut at the server limit; shows a notice. */
  truncated?: boolean
  /** The active type filter. */
  typeFilter?: FinanceEntryType | null
}

export type FinanceEntriesProps = FinanceBaseProps<
  'entries',
  FinanceEntry,
  FinanceEntryColumnId,
  FinanceEntryView,
  FinanceEntrySort,
  FinanceSituation
> &
  FinanceAccountFilterProps &
  FinanceCreateProps &
  FinanceSelectionProps &
  Pick<
    FinanceExtraProps,
    | 'cases'
    | 'categories'
    | 'clients'
    | 'feeTypeFilter'
    | 'kindFilter'
    | 'onAccountChange'
    | 'onAmountChange'
    | 'onBulkDelete'
    | 'onBulkOwnerChange'
    | 'onBulkSettle'
    | 'onCategoryChange'
    | 'onDueChange'
    | 'onFeeTypeFilterChange'
    | 'onKindFilterChange'
    | 'onOwnerChange'
    | 'onTypeFilterChange'
    | 'typeFilter'
  >

export type FinanceReceivablesProps = FinanceBaseProps<
  'receivables',
  FinanceReceivable,
  FinanceReceivableColumnId,
  FinanceReceivableView,
  FinanceReceivableSort,
  FinanceChargeStatus
> &
  FinanceCreateProps &
  FinanceSelectionProps &
  Pick<
    FinanceExtraProps,
    | 'onContact'
    | 'onIssueCharge'
    | 'onMarkCollected'
    | 'onReissueCharge'
    | 'truncated'
  >

export type FinanceStatementProps = FinanceBaseProps<
  'statement',
  FinanceStatementLine,
  FinanceStatementColumnId,
  FinanceStatementView,
  FinanceStatementSort,
  never
> &
  FinanceAccountFilterProps &
  Pick<
    FinanceExtraProps,
    'exportError' | 'exporting' | 'onPeriodChange' | 'period' | 'periods'
  >

export type FinanceClientMoneyProps = FinanceBaseProps<
  'clientMoney',
  FinanceClientBalance,
  FinanceClientMoneyColumnId,
  FinanceClientMoneyView,
  FinanceClientMoneySort,
  never
>

export type FinancePaymentsProps = FinanceBaseProps<
  'payments',
  FinancePayment,
  FinancePaymentColumnId,
  FinancePaymentView,
  FinancePaymentSort,
  FinancePaymentStatus
> &
  FinanceSelectionProps &
  Pick<
    FinanceExtraProps,
    'methodFilter' | 'onBulkFlag' | 'onBulkRefund' | 'onMethodFilterChange'
  >

export type FinanceProps =
  | FinanceClientMoneyProps
  | FinanceEntriesProps
  | FinancePaymentsProps
  | FinanceReceivablesProps
  | FinanceStatementProps
