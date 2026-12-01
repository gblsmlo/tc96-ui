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

export interface FinanceLinkedView {
  count?: number
  id: string
  label: string
}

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

export type FinanceEntryView = 'all' | 'payable' | 'receivable' | 'settled'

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
  className?: string
  collapsedGroupIds?: string[]
  context: TContext
  counts?: Partial<Record<TView, number>>
  currency?: string
  filtered?: boolean
  groupBy?: FinanceGroupBy | null
  labels?: FinanceLabelsOverride
  linkedViewId?: string | null
  linkedViews?: readonly FinanceLinkedView[]
  onCollapsedGroupIdsChange?: (groupIds: string[]) => void
  onExport?: () => void
  onGroupByChange?: (groupBy: FinanceGroupBy | null) => void
  onLinkedViewSelect?: (linkedViewId: string) => void
  onOpen?: (recordId: string) => void
  onOwnerFilterChange?: (ownerId: string | null) => void
  onPageChange?: (page: number) => void
  onSavedViewCreate?: () => void
  onSavedViewDelete?: (savedViewId: string) => void
  onSavedViewDuplicate?: (savedViewId: string) => void
  onSavedViewRename?: (savedViewId: string) => void
  onSavedViewSelect?: (savedViewId: string) => void
  onSavedViewUpdate?: () => void
  onSavePreference?: (
    preference: FinancePreference<TContext, TColumn, TSort>,
  ) => void
  onSortChange?: (sort: TSort | null) => void
  onStageChange?: (recordId: string, stage: TStage) => void
  onStageFilterChange?: (stages: TStage[]) => void
  onViewChange?: (view: TView) => void
  onVisibleColumnsChange?: (columns: TColumn[]) => void
  ownerFilter?: string | null
  owners?: FinancePerson[]
  ownersLoading?: boolean
  page?: number
  pageCount?: number
  pageSize?: number
  records: TRecord[]
  savedViewId?: string | null
  savedViewModified?: boolean
  savedViews?: FinanceSavedView[]
  savedViewsLoading?: boolean
  savedViewsPending?: boolean
  sort?: TSort | null
  stageFilter?: TStage[]
  total?: number
  view?: TView
  viewOrder?: readonly string[]
  views?: readonly TView[]
  visibleColumns?: readonly TColumn[]
}

export interface FinanceSelectionProps {
  onExportSelected?: (recordIds: string[]) => void
  onSelectedIdsChange?: (recordIds: string[]) => void
  selectedIds?: string[]
}

export interface FinanceCreateProps {
  onCreate?: () => void
}

export interface FinanceAccountFilterProps {
  accountFilter?: string | null
  accounts?: FinanceAccount[]
  accountsLoading?: boolean
  onAccountFilterChange?: (accountId: string | null) => void
}

export interface FinanceExtraProps
  extends FinanceAccountFilterProps,
    FinanceCreateProps,
    FinanceSelectionProps {
  cases?: FinanceOption[]
  categories?: FinanceCategory[]
  clients?: FinanceOption[]
  exportError?: boolean
  exporting?: boolean
  feeTypeFilter?: FinanceFeeType | null
  kindFilter?: FinanceEntryKind | null
  methodFilter?: FinancePaymentMethod | null
  onAccountChange?: (entryId: string, accountId: string | null) => void
  onAmountChange?: (entryId: string, amountCents: number) => void
  onBulkDelete?: (entryIds: string[]) => void
  onBulkFlag?: (paymentIds: string[]) => void
  onBulkOwnerChange?: (entryIds: string[], ownerId: string) => void
  onBulkRefund?: (paymentIds: string[]) => void
  onBulkSettle?: (entryIds: string[], accountId: string) => void
  onCategoryChange?: (entryId: string, categoryId: string | null) => void
  onContact?: (receivableId: string) => void
  onDueChange?: (entryId: string, dueOn: string) => void
  onExport?: () => void
  onFeeTypeFilterChange?: (feeType: FinanceFeeType | null) => void
  onIssueCharge?: (receivableId: string) => void
  onKindFilterChange?: (kind: FinanceEntryKind | null) => void
  onMarkCollected?: (receivableIds: string[]) => void
  onMethodFilterChange?: (method: FinancePaymentMethod | null) => void
  onOwnerChange?: (entryId: string, ownerId: string) => void
  onPeriodChange?: (periodId: string | null) => void
  onReissueCharge?: (receivableId: string) => void
  onTypeFilterChange?: (type: FinanceEntryType | null) => void
  period?: string | null
  periods?: FinanceOption[]
  truncated?: boolean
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
