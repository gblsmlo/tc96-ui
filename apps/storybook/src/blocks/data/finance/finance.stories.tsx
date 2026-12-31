import {
  ArchiveIcon,
  ArrowRightIcon,
  ArrowsClockwiseIcon,
  ArrowUUpLeftIcon,
  BoxArrowUpIcon,
  BriefcaseIcon,
  ChatCircleIcon,
  CheckCircleIcon,
  CoinsIcon,
  CopyIcon,
  DownloadSimpleIcon,
  FlagIcon,
  GaugeIcon,
  HourglassIcon,
  HouseIcon,
  ListNumbersIcon,
  NotePencilIcon,
  PauseIcon,
  PencilSimpleIcon,
  PiggyBankIcon,
  PlayIcon,
  ScalesIcon,
  SealCheckIcon,
  ShoppingBagIcon,
  TargetIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  TrashIcon,
  UsersFourIcon,
  XIcon,
} from '@phosphor-icons/react'
import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import {
  propertyToneClassName,
  propertyToneColor,
} from '@tc96/core/property-tone'
import {
  Amount,
  Collection,
  type CollectionCellProps,
  CollectionKanbanCard,
  type CollectionKanbanGroupProps,
  type CollectionRecordProps,
  type CollectionSlotProps,
  type CollectionStateOf,
  type CollectionTableGroupProps,
  DateProperty,
  defineCollectionParts,
  EditableInputCell,
  IconLabelProperty,
  initialCollectionState,
  KanbanCardControl,
  parseNumberPropertyValue,
  PersonProperty,
  SelectProperty,
  StatList,
  StatusBadge,
  TextProperty,
  TrendIndicator,
  Widget,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@tc96/primitives/card'
import { Grid } from '@tc96/primitives/grid'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Label } from '@tc96/primitives/label'
import {
  accountTypeIcons,
  directionAppearance,
  paymentMethodIcons,
  propertyIcons,
} from '@tc96/primitives/lib/vocabulary'
import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@tc96/primitives/meter'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@tc96/primitives/number-field'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import { useId, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import {
  applyRecordsAction,
  type CollectionRules,
  pageOfRecords,
} from '../shared/collection-records.ts'
import {
  entries,
  entriesCollection,
  entriesRules,
  entryAccountOptions,
  entryCashAccountOptions,
  entryCatalogs,
  entryCategoryOptions,
  entryDirections,
  entryOwnerOptions,
  entrySavedViews,
  entrySituationOptions,
  settleAccounts,
} from './fixtures/finance-1.ts'
import {
  chargeOptions,
  receivableEffects,
  receivables,
  receivablesCollection,
  receivablesRules,
} from './fixtures/finance-2.ts'
import {
  statementCatalogs,
  statementCategoryOptions,
  statementCollection,
  statementLines,
  statementRules,
} from './fixtures/finance-3.ts'
import {
  payments,
  paymentsCollection,
  paymentsRules,
  paymentStatusOptions,
} from './fixtures/finance-4.ts'
import {
  clientBalances,
  clientMoneyCollection,
  clientMoneyRules,
} from './fixtures/finance-5.ts'
import {
  installmentCatalogs,
  installmentMonths,
  installmentPurchases,
  installmentsCollection,
  installmentsRules,
} from './fixtures/finance-6.ts'
import {
  accountBalances,
  accountCatalogs,
  accountsCollection,
  accountsRules,
  accountTotalsOf,
} from './fixtures/finance-7.ts'
import {
  cardCatalogs,
  cardInvoiceOptions,
  cardsCollection,
  cardsRules,
  creditCards,
  paidCard,
} from './fixtures/finance-8.ts'
import {
  type CardInvoice,
  cardInvoices,
  cardPurchases,
  invoiceAppearance,
  purchaseCatalogs,
  purchaseCategoryOptions,
  purchasesCollection,
  purchaseScopeOptions,
  purchasesRules,
} from './fixtures/finance-9.ts'
import {
  applyBudgetAction,
  budgetCollection,
  budgetLines,
  budgetMonthOf,
  budgetRules,
} from './fixtures/finance-10.ts'
import {
  goalCatalogs,
  goalPersonOptions,
  goalsCollection,
  goalsRules,
  savingsGoals,
} from './fixtures/finance-11.ts'
import {
  holdings,
  holdingsCollection,
  holdingsRules,
  investmentClasses,
} from './fixtures/finance-12.ts'
import {
  applyWishAction,
  wishCatalogs,
  wishes,
  wishesCollection,
  wishesRules,
  wishPriorityOptions,
  wishScopeOptions,
  wishStageOptions,
  wishTotalsOf,
} from './fixtures/finance-13.ts'
import { housePersonOptions } from './fixtures/people.ts'

/** What the app keeps for a collection: its state and its records, with each gesture applied to them. */
function useAppRecords<
  TState extends Parameters<typeof pageOfRecords>[1],
  TRecord extends { readonly id: string },
>(
  initialState: TState,
  sample: readonly TRecord[],
  rules: CollectionRules<TRecord>,
) {
  const [state, setState] = useState(initialState)
  const [records, setRecords] = useState(sample)
  const { page, ...shown } = pageOfRecords(records, state, rules)
  return {
    apply: (action: object) =>
      setRecords((current) => applyRecordsAction(current, action, rules)),
    patch: (ids: readonly string[], fields: Partial<TRecord>) =>
      setRecords((current) =>
        current.map((record) =>
          ids.includes(record.id) ? { ...record, ...fields } : record,
        ),
      ),
    records,
    setRecords,
    setState,
    shown: { ...shown, state: { ...state, page } },
  }
}

const money = { currency: 'BRL', locale: 'pt-BR' } as const

const moneyText = (cents: number) => formatAmount(cents / 100, money)

function dayText(day: string, format: Parameters<typeof formatDate>[1]) {
  const parsed = parseDayOrInstant(day)
  return parsed ? formatDate(parsed, format, { locale: 'pt-BR' }) : ''
}

function Money({ cents }: { cents: number }) {
  return <Amount className="font-medium" format={money} value={cents / 100} />
}

function SignedMoney({
  cents,
  direction,
  texts,
}: {
  cents: number
  direction: 'in' | 'none' | 'out'
  texts: { amountIn: string; amountOut: string }
}) {
  const amount = moneyText(Math.abs(cents))
  const names = {
    in: texts.amountIn.replace('{amount}', amount),
    none: amount,
    out: texts.amountOut.replace('{amount}', amount),
  }
  return (
    <Amount
      aria-label={names[direction]}
      className={
        direction === 'in'
          ? 'font-medium text-success-foreground'
          : 'font-medium'
      }
      format={
        direction === 'none' ? money : { ...money, signDisplay: 'exceptZero' }
      }
      role="img"
      value={cents / 100}
    />
  )
}

function TitleCell({ record }: { record: { title: string } }) {
  return (
    <Text className="min-w-0" leading="none" size="sm" truncate weight="medium">
      {record.title}
    </Text>
  )
}

function CellText({ children }: { children: string }) {
  return (
    <Text
      className="block min-w-0"
      leading="none"
      size="sm"
      title={children}
      truncate
    >
      {children}
    </Text>
  )
}

function DayField({
  label,
  overdue = false,
  value,
}: {
  label: string
  overdue?: boolean
  value: string | null
}) {
  return (
    <DateProperty
      ariaLabel={label}
      isOverdue={overdue}
      labels={{ fallback: '—' }}
      locale="pt-BR"
      value={value}
      variant="plain"
    />
  )
}

function ExportButton({
  report,
  texts,
}: {
  report: (action: { event: 'export'; payload: null; type: 'event' }) => void
  texts: { export: string }
}) {
  return (
    <ToolbarButton
      onClick={() => report({ event: 'export', payload: null, type: 'event' })}
      render={<Button variant="outline" />}
    >
      <DownloadSimpleIcon aria-hidden="true" />
      <span className="max-sm:sr-only">{texts.export}</span>
    </ToolbarButton>
  )
}

type EntryCell = CollectionCellProps<typeof entriesCollection>

function EntryTitleCell({ labels, record }: EntryCell) {
  const { icon: Icon, tone } = directionAppearance[entryDirections[record.type]]
  return (
    <Stack align="center" className="min-w-0" direction="row" gap="3">
      <IconFrame color={propertyToneColor[tone]} shape="rounded" size="xs">
        <Icon aria-hidden="true" />
      </IconFrame>
      <span className="sr-only">{labels.options.kind[record.kind]}</span>
      <TitleCell record={record} />
    </Stack>
  )
}

function EntryAccountMark({
  id,
  texts,
}: {
  id: string | null | undefined
  texts: EntryCell['texts']
}) {
  const account = entryCatalogs.accounts.find((option) => option.id === id)
  if (!account) return <Text size="sm">{texts.noValue}</Text>
  const Icon = accountTypeIcons[account.icon]
  return (
    <>
      <Icon
        aria-label={texts.accountTypes[account.icon]}
        className="size-4 shrink-0 text-muted-foreground"
        role="img"
      />
      <Text leading="none" size="sm" truncate>
        {account.label}
      </Text>
    </>
  )
}

function EntryAccountCell({ labels, record, report, texts }: EntryCell) {
  if (record.counterpartAccountId)
    return (
      <Stack align="center" className="min-w-0 gap-1.5" direction="row" gap="0">
        <EntryAccountMark id={record.accountId} texts={texts} />
        <ArrowRightIcon aria-hidden="true" className="size-3.5 shrink-0" />
        <EntryAccountMark id={record.counterpartAccountId} texts={texts} />
      </Stack>
    )
  return (
    <SelectProperty
      allowEmpty
      ariaLabel={labels.columns.account}
      labels={{ emptyOption: texts.noAccount, fallback: texts.noValue }}
      onValueChange={(value) =>
        report({ field: 'accountId', id: record.id, type: 'edit', value })
      }
      options={
        record.offersCards ? entryAccountOptions : entryCashAccountOptions
      }
      readOnly={!record.canEdit}
      value={record.accountId}
      variant="plain"
    />
  )
}

function EntryCategoryCell({ labels, record, report, texts }: EntryCell) {
  return (
    <SelectProperty
      allowEmpty
      ariaLabel={labels.columns.category}
      labels={{ emptyOption: texts.noCategory, fallback: texts.noValue }}
      onValueChange={(value) =>
        report({ field: 'categoryId', id: record.id, type: 'edit', value })
      }
      options={entryCategoryOptions[record.type]}
      readOnly={!record.canEdit || record.type === 'transfer'}
      value={record.categoryId}
      variant="plain"
    />
  )
}

function EntryAmountCell({ labels, record, report, texts }: EntryCell) {
  const { amountCents, canEditAmount, id, type } = record
  const direction = entryDirections[type]
  if (!canEditAmount)
    return (
      <SignedMoney
        cents={direction === 'out' ? -amountCents : amountCents}
        direction={direction}
        texts={texts}
      />
    )
  return (
    <TextProperty
      ariaLabel={labels.columns.amount}
      className={
        direction === 'in'
          ? 'font-medium text-success-foreground tabular-nums'
          : 'font-medium tabular-nums'
      }
      editing="inline"
      onCommit={(text) => {
        const value = parseNumberPropertyValue(
          text?.replace(/^[+-]/, '') ?? null,
          { fractionDigits: 2, locale: 'pt-BR' },
        )
        if (value && value !== amountCents)
          report({ field: 'amountCents', id, type: 'edit', value })
      }}
      value={formatAmount(
        (direction === 'out' ? -amountCents : amountCents) / 100,
        direction === 'none' ? money : { ...money, signDisplay: 'exceptZero' },
      )}
      variant="plain"
    />
  )
}

function EntrySituationCell({ labels, record, report }: EntryCell) {
  const options =
    record.situation === 'overdue'
      ? entrySituationOptions.overdue
      : entrySituationOptions.onTime
  return (
    <SelectProperty
      ariaLabel={labels.columns.situation}
      onValueChange={(next) => {
        const option = options.find(({ value }) => value === next)
        if (option)
          report({
            field: 'situation',
            id: record.id,
            type: 'edit',
            value: option.value,
          })
      }}
      options={options}
      readOnly={!record.canEditStatus}
      value={record.situation}
      variant="plain"
    />
  )
}

const entriesParts = defineCollectionParts(entriesCollection, {
  cells: {
    account: EntryAccountCell,
    amount: EntryAmountCell,
    case: ({ catalogs, labels, record, texts }) => (
      <TextProperty
        ariaLabel={labels.columns.case}
        labels={{ fallback: texts.noValue }}
        value={
          catalogs.cases?.find(({ id }) => id === record.caseId)?.label ?? null
        }
        variant="plain"
      />
    ),
    category: EntryCategoryCell,
    client: ({ catalogs, labels, record, texts }) => (
      <TextProperty
        ariaLabel={labels.columns.client}
        labels={{ fallback: texts.noValue }}
        value={
          catalogs.clients?.find(({ id }) => id === record.clientId)?.label ??
          null
        }
        variant="plain"
      />
    ),
    due: ({ labels, record, report }) => (
      <DateProperty
        ariaLabel={labels.columns.due}
        isOverdue={record.situation === 'overdue'}
        locale="pt-BR"
        onValueChange={(value) => {
          if (value)
            report({
              field: 'dueOn',
              id: record.id,
              type: 'edit',
              value: value.slice(0, 10),
            })
        }}
        readOnly={!record.canEditDue}
        value={record.dueOn}
        variant="plain"
      />
    ),
    feeType: ({ labels, record }) =>
      record.feeType ? (
        <TextProperty
          ariaLabel={labels.columns.feeType}
          value={labels.options.feeType[record.feeType]}
          variant="plain"
        />
      ) : null,
    owner: ({ labels, record, report, texts }) => (
      <PersonProperty
        ariaLabel={labels.columns.owner}
        onValueChange={(value) =>
          report({ field: 'ownerId', id: record.id, type: 'edit', value })
        }
        options={entryOwnerOptions}
        placeholder={texts.unassigned}
        readOnly={!record.canEdit}
        value={record.ownerId}
        variant="plain"
      />
    ),
    situation: EntrySituationCell,
    title: EntryTitleCell,
  },
  icons: {
    ...accountTypeIcons,
    account: propertyIcons.account,
    amount: propertyIcons.amount,
    case: propertyIcons.case,
    category: propertyIcons.category,
    client: propertyIcons.client,
    delete: TrashIcon,
    due: propertyIcons.due,
    export: DownloadSimpleIcon,
    feeType: propertyIcons.feeType,
    person: propertyIcons.person,
    settle: CheckCircleIcon,
    status: propertyIcons.status,
    type: propertyIcons.type,
  },
})

/** What every story reports, whatever its definition. */
interface Gestures {
  readonly onAction?: (action: object) => void
  readonly onStateChange?: (next: object, change: object) => void
}

/** The money of a firm or of a house as a collection: entries, charges, a statement, payments, accounts, cards, a budget, goals, a portfolio and a wishlist. */
const meta = preview.meta({
  args: { onAction: fn(), onStateChange: fn() },
  component: metaComponent<Gestures>(Collection),
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Data/Finance',
})

/** For the entries of a firm, with what is to receive and to pay in views of their own, paid, assigned or deleted together from the selection. */
export const Finance1 = meta.story({
  name: 'Finance1',
  parameters: { docs: { source: { inlineLimit: 1200 } } },
  render: function Render({ onAction, onStateChange }) {
    const app = useAppRecords(
      initialCollectionState(entriesCollection),
      entries,
      entriesRules,
    )
    const { records, state } = app.shown
    const receives = records.some(
      ({ canSettle, id, type }) =>
        canSettle && type === 'income' && state.selectedIds.includes(id),
    )
    const countOf = (view: string) =>
      app.records.filter((entry) => entriesRules.inView(entry, view)).length
    return (
      <Collection
        {...app.shown}
        catalogs={{
          ...entryCatalogs,
          settleAccounts: receives
            ? settleAccounts.income
            : settleAccounts.other,
        }}
        counts={{
          all: app.records.length,
          payable: countOf('payable'),
          receivable: countOf('receivable'),
        }}
        definition={entriesCollection}
        locale="pt-BR"
        onAction={(action) => {
          if (action.type === 'run' && action.action === 'settle')
            app.patch(action.ids, {
              accountId: action.choice ?? null,
              situation: 'settled',
            })
          else app.apply(action)
          onAction?.(action)
        }}
        onStateChange={(next, change) => {
          const saved =
            change.type === 'savedView' &&
            entrySavedViews.find(({ id }) => id === next.savedViewId)
          app.setState(saved ? { ...next, ...saved.settings } : next)
          onStateChange?.(next, change)
        }}
        parts={entriesParts}
        savedViews={entrySavedViews}
      />
    )
  },
})

type ReceivableCell = CollectionCellProps<typeof receivablesCollection>

function ReceivableDueCell({ record }: ReceivableCell) {
  const { label, tone } = record.due
  const className = {
    danger: 'text-destructive-foreground',
    neutral: 'text-muted-foreground',
    warning: 'text-warning-foreground',
  }
  return (
    <Text className={className[tone]} size="sm">
      {label}
    </Text>
  )
}

function ReceivableChargeCell({
  labels,
  record,
  report,
  texts,
}: ReceivableCell) {
  const { canEditStatus, charge, chargeFailedOn, id } = record
  if (chargeFailedOn)
    return (
      <Text className="block" foreground="destructive" size="sm">
        {texts.chargeFailed.replace(
          '{day}',
          dayText(chargeFailedOn, 'dateNumeric'),
        )}
      </Text>
    )
  if (!charge)
    return (
      <Text foreground="muted" size="sm">
        {texts.noCharge}
      </Text>
    )
  const options = chargeOptions[charge]
  return (
    <SelectProperty
      ariaLabel={labels.columns.charge}
      onValueChange={(next) => {
        const option = options.find(({ value }) => value === next)
        if (option)
          report({ field: 'charge', id, type: 'edit', value: option.value })
      }}
      options={options}
      readOnly={!canEditStatus}
      value={charge}
      variant="plain"
    />
  )
}

const receivablesParts = defineCollectionParts(receivablesCollection, {
  cells: {
    amount: ({ record }) => <Money cents={record.amountCents} />,
    charge: ReceivableChargeCell,
    due: ReceivableDueCell,
    installment: ({ record, texts }) =>
      record.installment ? (
        <CellText>
          {texts.installmentOf
            .replace('{number}', String(record.installment.number))
            .replace('{count}', String(record.installment.count))}
        </CellText>
      ) : null,
    lastContact: ({ record }) => <CellText>{record.lastContact}</CellText>,
    service: ({ record }) => <CellText>{record.service}</CellText>,
    title: TitleCell,
  },
  icons: {
    amount: propertyIcons.amount,
    charge: propertyIcons.charge,
    collected: CheckCircleIcon,
    due: propertyIcons.due,
    export: DownloadSimpleIcon,
    installment: ListNumbersIcon,
    lastContact: ChatCircleIcon,
    reissue: ArrowsClockwiseIcon,
    service: BriefcaseIcon,
    status: propertyIcons.status,
  },
})

/** For the queue of installments to collect, with how late each one is, the last contact and the charge at the bank. */
export const Finance2 = meta.story({
  name: 'Finance2',
  parameters: { docs: { source: { inlineLimit: 700 } } },
  render: function Render({ onAction, onStateChange }) {
    const app = useAppRecords(
      initialCollectionState(receivablesCollection),
      receivables,
      receivablesRules,
    )
    return (
      <Collection
        {...app.shown}
        definition={receivablesCollection}
        locale="pt-BR"
        onAction={(action) => {
          if (action.type === 'run')
            app.patch(action.ids, receivableEffects[action.action] ?? {})
          app.apply(action)
          onAction?.(action)
        }}
        onStateChange={(next, change) => {
          app.setState(next)
          onStateChange?.(next, change)
        }}
        parts={receivablesParts}
      />
    )
  },
})

type StatementCell = CollectionCellProps<typeof statementCollection>

function StatementKindCell({ record, texts }: StatementCell) {
  const { direction, kind } = record
  if (kind !== 'settlement')
    return <CellText>{texts.statementKinds[kind]}</CellText>
  return (
    <CellText>{direction === 'in' ? texts.inflow : texts.outflow}</CellText>
  )
}

function StatementAccountCell({ record, texts }: StatementCell) {
  if (!record.counterpartAccount) return null
  const { label, type } = record.counterpartAccount
  const Icon = accountTypeIcons[type]
  return (
    <Stack
      align="center"
      className="min-w-0 gap-1.5"
      direction="row"
      gap="0"
      title={label}
    >
      <Icon
        aria-label={texts.accountTypes[type]}
        className="size-4 shrink-0 text-muted-foreground"
        role="img"
      />
      <Text leading="none" size="sm" truncate>
        {label}
      </Text>
    </Stack>
  )
}

function StatementCategoryCell({
  labels,
  record,
  report,
  texts,
}: StatementCell) {
  const { canEdit, categoryId, direction, id, kind } = record
  return (
    <SelectProperty
      allowEmpty
      ariaLabel={labels.columns.category}
      labels={{ emptyOption: texts.noCategory, fallback: texts.noValue }}
      onValueChange={(value) =>
        report({ field: 'categoryId', id, type: 'edit', value })
      }
      options={
        statementCategoryOptions[kind === 'reversal' ? 'refund' : direction]
      }
      readOnly={!canEdit}
      value={categoryId}
      variant="plain"
    />
  )
}

const statementParts = defineCollectionParts(statementCollection, {
  cells: {
    amount: ({ record, texts }) => (
      <SignedMoney
        cents={record.amountCents}
        direction={record.direction}
        texts={texts}
      />
    ),
    balance: ({ record }) => <Money cents={record.balanceCents} />,
    category: StatementCategoryCell,
    counterpartAccount: StatementAccountCell,
    day: ({ labels, record }) => (
      <DayField label={labels.columns.day} value={record.day} />
    ),
    kind: StatementKindCell,
    reason: ({ record }) =>
      record.reason ? <CellText>{record.reason}</CellText> : null,
    title: TitleCell,
  },
  icons: {
    ...accountTypeIcons,
    account: propertyIcons.account,
    amount: propertyIcons.amount,
    balance: propertyIcons.balance,
    category: propertyIcons.category,
    date: propertyIcons.date,
    reason: NotePencilIcon,
    type: propertyIcons.type,
  },
  slots: { toolbarEnd: ExportButton },
})

/** For the statement of one bank account: what came in, what went out and the balance after each line, exported by month. */
export const Finance3 = meta.story({
  name: 'Finance3',
  parameters: { docs: { source: { inlineLimit: 700 } } },
  render: function Render({ onAction, onStateChange }) {
    const initialState: CollectionStateOf<typeof statementCollection> = {
      ...initialCollectionState(statementCollection),
      filters: { account: 'itau' },
    }
    const app = useAppRecords(initialState, statementLines, statementRules)
    return (
      <Collection
        {...app.shown}
        catalogs={statementCatalogs}
        definition={statementCollection}
        locale="pt-BR"
        onAction={(action) => {
          app.apply(action)
          onAction?.(action)
        }}
        onStateChange={(next, change) => {
          app.setState(next)
          onStateChange?.(next, change)
        }}
        parts={statementParts}
      />
    )
  },
})

type PaymentCell = CollectionCellProps<typeof paymentsCollection>

function PaymentStatusCell({ labels, record, report }: PaymentCell) {
  const options =
    record.status === 'failed'
      ? paymentStatusOptions.failed
      : paymentStatusOptions.other
  return (
    <SelectProperty
      ariaLabel={labels.columns.status}
      onValueChange={(next) => {
        const option = options.find(({ value }) => value === next)
        if (option)
          report({
            field: 'status',
            id: record.id,
            type: 'edit',
            value: option.value,
          })
      }}
      options={options}
      readOnly={!record.canEditStatus}
      value={record.status}
      variant="plain"
    />
  )
}

function PaymentMethodCell({ labels, record }: PaymentCell) {
  const Icon = paymentMethodIcons[record.method]
  return (
    <Stack align="center" className="min-w-0" direction="row">
      <Icon aria-hidden="true" className="size-4 shrink-0" />
      <Text leading="none" size="sm" truncate>
        {labels.options.method[record.method]}
        {record.lastFour ? ` •••• ${record.lastFour}` : null}
      </Text>
    </Stack>
  )
}

const paymentsParts = defineCollectionParts(paymentsCollection, {
  cells: {
    amount: ({ record }) => <Money cents={record.amountCents} />,
    client: ({ record }) => <CellText>{record.client}</CellText>,
    date: ({ labels, record }) => (
      <DayField label={labels.columns.date} value={record.occurredAt} />
    ),
    id: ({ record }) => <CellText>{record.id}</CellText>,
    method: PaymentMethodCell,
    status: PaymentStatusCell,
    title: TitleCell,
  },
  icons: {
    amount: propertyIcons.amount,
    client: propertyIcons.client,
    date: propertyIcons.date,
    export: DownloadSimpleIcon,
    flag: FlagIcon,
    method: propertyIcons.method,
    refund: ArrowUUpLeftIcon,
    status: propertyIcons.status,
  },
  slots: { toolbarEnd: ExportButton },
})

/** For the payments a business received, with the method and the status of each one, refunded or flagged from the selection. */
export const Finance4 = meta.story({
  name: 'Finance4',
  parameters: { docs: { source: { inlineLimit: 600 } } },
  render: function Render({ onAction, onStateChange }) {
    const app = useAppRecords(
      initialCollectionState(paymentsCollection),
      payments,
      paymentsRules,
    )
    return (
      <Collection
        {...app.shown}
        definition={paymentsCollection}
        locale="pt-BR"
        onAction={(action) => {
          if (action.type === 'run' && action.action === 'refund')
            app.patch(action.ids, { status: 'refunded' })
          app.apply(action)
          onAction?.(action)
        }}
        onStateChange={(next, change) => {
          app.setState(next)
          onStateChange?.(next, change)
        }}
        parts={paymentsParts}
      />
    )
  },
})

const clientMoneyParts = defineCollectionParts(clientMoneyCollection, {
  cells: {
    balance: ({ record }) => <Money cents={record.balanceCents} />,
    title: TitleCell,
  },
  icons: { balance: propertyIcons.balance },
  slots: { toolbarEnd: ExportButton },
})

/** For the money a firm holds for its clients, with one balance per client. */
export const Finance5 = meta.story({
  name: 'Finance5',
  render: function Render({ onAction, onStateChange }) {
    const app = useAppRecords(
      initialCollectionState(clientMoneyCollection),
      clientBalances,
      clientMoneyRules,
    )
    return (
      <Collection
        {...app.shown}
        definition={clientMoneyCollection}
        locale="pt-BR"
        onAction={(action) => {
          app.apply(action)
          onAction?.(action)
        }}
        onStateChange={(next, change) => {
          app.setState(next)
          onStateChange?.(next, change)
        }}
        parts={clientMoneyParts}
      />
    )
  },
})

function InstallmentMonths({
  texts,
}: CollectionSlotProps<typeof installmentsCollection>) {
  const id = useId()
  const [price, setPrice] = useState<number | null>(null)
  const [count, setCount] = useState<number | null>(10)
  const installments = Math.max(1, count ?? 1)
  const addedCents = price ? Math.round((price * 100) / installments) : 0
  const months = installmentMonths.map((month, index) => ({
    ...month,
    added: index < installments ? addedCents : 0,
  }))
  const highest = Math.max(
    ...months.map(({ added, amountCents }) => amountCents + added),
  )
  const heightOf = (cents: number) => ({
    flexBasis: `${(cents / highest) * 100}%`,
  })
  return (
    <Widget density="medium" title={texts.months}>
      <div className="@container">
        <Grid
          className="@2xl:flex grid-cols-[auto_1fr_auto]"
          gap="3"
          render={<ol />}
        >
          {months.map(({ added, amountCents, label }) => (
            <Grid
              className="col-span-3 @2xl:flex-1 @2xl:grid-cols-1 grid-cols-subgrid @2xl:content-end items-center gap-x-3 gap-y-1.5 tabular-nums"
              gap="0"
              key={label}
              render={<li />}
            >
              <div
                aria-hidden="true"
                className="@2xl:order-first order-2 flex @2xl:h-18 h-3 @2xl:w-10 @2xl:flex-col flex-row-reverse justify-end gap-0.5"
              >
                {added ? (
                  <span
                    className="rounded-sm border border-chart-2 border-dashed bg-chart-2/16"
                    style={heightOf(added)}
                  />
                ) : null}
                <span
                  className="rounded-sm bg-chart-1"
                  style={heightOf(amountCents)}
                />
              </div>
              <Text className="order-1" foreground="muted" size="xs">
                {label}
              </Text>
              <Text className="order-3" size="sm" weight="medium">
                {moneyText(amountCents + added)}
              </Text>
            </Grid>
          ))}
        </Grid>
      </div>
      <Stack align="end" className="border-t pt-4" direction="row" gap="4" wrap>
        <Grid>
          <Label htmlFor={`${id}-price`}>{texts.tryAmount}</Label>
          <NumberField
            className="w-40"
            format={{ currency: 'BRL', style: 'currency' }}
            id={`${id}-price`}
            locale="pt-BR"
            min={0}
            onValueChange={setPrice}
            value={price}
          >
            <NumberFieldGroup>
              <NumberFieldInput className="text-start" />
            </NumberFieldGroup>
          </NumberField>
        </Grid>
        <Grid>
          <Label htmlFor={`${id}-count`}>{texts.tryCount}</Label>
          <NumberField
            className="w-36"
            id={`${id}-count`}
            locale="pt-BR"
            max={48}
            min={1}
            onValueChange={setCount}
            value={count}
          >
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
        </Grid>
        <Text
          className="tabular-nums empty:hidden sm:leading-8"
          render={<output htmlFor={`${id}-price ${id}-count`} />}
          size="sm"
          weight="medium"
        >
          {addedCents
            ? texts.monthsAdded.replace('{amount}', moneyText(addedCents))
            : null}
        </Text>
      </Stack>
    </Widget>
  )
}

const installmentsParts = defineCollectionParts(installmentsCollection, {
  cells: {
    amount: ({ record }) => <Money cents={record.amountCents} />,
    ends: ({ record }) => (
      <Text className="tabular-nums" size="sm">
        {dayText(record.endsOn, 'month')}
      </Text>
    ),
    progress: ({ labels, record, texts }) => {
      const text = texts.installment
        .replace('{paid}', String(record.paid))
        .replace('{count}', String(record.count))
      return (
        <Stack className="w-full max-w-32 gap-1.5" gap="0">
          <Meter
            aria-label={labels.columns.progress}
            getAriaValueText={() => text}
            max={record.count}
            value={record.paid}
          />
          <Text
            aria-hidden="true"
            className="tabular-nums"
            foreground="muted"
            size="xs"
          >
            {text}
          </Text>
        </Stack>
      )
    },
    remaining: ({ record }) => <Money cents={record.remainingCents} />,
    title: ({ record }) => (
      <Stack className="min-w-0 gap-0.5" gap="0">
        <Text size="sm" truncate weight="medium">
          {record.title}
        </Text>
        <Text foreground="muted" size="xs" truncate>
          {record.card}
        </Text>
      </Stack>
    ),
  },
  icons: {
    account: propertyIcons.account,
    amount: propertyIcons.amount,
    date: propertyIcons.date,
    installment: ListNumbersIcon,
  },
  slots: { beforeRecords: InstallmentMonths },
})

/** For the purchases still being paid in installments, with the weight of the next months and what a new purchase would add to them. */
export const Finance6 = meta.story({
  name: 'Finance6',
  parameters: { docs: { source: { inlineLimit: 600 } } },
  render: function Render({ onAction, onStateChange }) {
    const app = useAppRecords(
      initialCollectionState(installmentsCollection),
      installmentPurchases,
      installmentsRules,
    )
    return (
      <Collection
        {...app.shown}
        catalogs={installmentCatalogs}
        definition={installmentsCollection}
        locale="pt-BR"
        onAction={(action) => {
          if (action.type === 'run')
            app.setRecords((current) =>
              current.filter(({ id }) => !action.ids.includes(id)),
            )
          onAction?.(action)
        }}
        onStateChange={(next, change) => {
          app.setState(next)
          onStateChange?.(next, change)
        }}
        parts={installmentsParts}
      />
    )
  },
})

interface AccountsOptions {
  readonly totals: ReturnType<typeof accountTotalsOf>
}

function AccountTotals({
  options,
  texts,
}: CollectionSlotProps<typeof accountsCollection, AccountsOptions>) {
  const { balance, expected } = options.totals.all
  return (
    <StatList
      aria-label={texts.totals}
      stats={[
        { id: 'balance', label: texts.totalBalance, value: moneyText(balance) },
        {
          id: 'expected',
          label: texts.totalExpected,
          value: moneyText(expected),
        },
      ]}
      variant="muted"
    />
  )
}

function AccountSubtotal({
  column,
  group,
  options,
}: CollectionTableGroupProps<typeof accountsCollection, AccountsOptions>) {
  if (column !== 'balance' && column !== 'expected') return null
  const type = accountCatalogs.types.find(({ id }) => id === group.value)
  return type ? (
    <Text className="tabular-nums" size="sm" weight="semibold">
      {moneyText(options.totals[type.id][column])}
    </Text>
  ) : null
}

const accountsParts = defineCollectionParts<
  typeof accountsCollection,
  AccountsOptions
>(accountsCollection, {
  cells: {
    balance: ({ record }) => <Money cents={record.balanceCents} />,
    expected: ({ record }) => <Money cents={record.expectedBalanceCents} />,
    institution: ({ record }) =>
      record.institution ? <CellText>{record.institution}</CellText> : null,
    lastMovement: ({ labels, record }) => (
      <DayField
        label={labels.columns.lastMovement}
        value={record.lastMovementOn}
      />
    ),
    title: ({ record, texts }) => {
      const Icon = accountTypeIcons[record.type]
      return (
        <Stack align="center" className="min-w-0" direction="row">
          <Icon
            aria-label={texts.accountTypes[record.type]}
            className="size-4 shrink-0 text-muted-foreground"
            role="img"
          />
          <TitleCell record={record} />
          {record.archived ? (
            <StatusBadge className="shrink-0" status="warning">
              {texts.archived}
            </StatusBadge>
          ) : null}
        </Stack>
      )
    },
  },
  icons: {
    ...accountTypeIcons,
    adjust: ScalesIcon,
    archive: ArchiveIcon,
    archived: ArchiveIcon,
    balance: propertyIcons.balance,
    date: propertyIcons.date,
    edit: PencilSimpleIcon,
    transfer: directionAppearance.none.icon,
    unarchive: BoxArrowUpIcon,
  },
  options: { totals: accountTotalsOf([]) },
  slots: { beforeRecords: AccountTotals, tableGroup: AccountSubtotal },
})

/** For the accounts of a house grouped by type, each with its balance now and the one expected at the end of the month, under the total of them all. */
export const Finance7 = meta.story({
  name: 'Finance7',
  parameters: { docs: { source: { inlineLimit: 700 } } },
  render: function Render({ onAction, onStateChange }) {
    const app = useAppRecords(
      initialCollectionState(accountsCollection),
      accountBalances,
      accountsRules,
    )
    const found = pageOfRecords(
      app.records,
      { ...app.shown.state, page: 1, pageSize: app.records.length },
      accountsRules,
    )
    return (
      <Collection
        {...app.shown}
        catalogs={accountCatalogs}
        definition={accountsCollection}
        locale="pt-BR"
        onAction={(action) => {
          app.apply(action)
          onAction?.(action)
        }}
        onStateChange={(next, change) => {
          app.setState(next)
          onStateChange?.(next, change)
        }}
        parts={{
          ...accountsParts,
          options: { totals: accountTotalsOf(found.records) },
        }}
      />
    )
  },
})

type CreditCardCell = CollectionCellProps<typeof cardsCollection>

const cardCaption = ({ record, texts }: CreditCardCell) =>
  texts.cardEnding
    .replace('{brand}', record.brand)
    .replace('{digits}', record.lastFour)

const limitUse = ({ record, texts }: CreditCardCell) =>
  texts.limitUse
    .replace('{used}', moneyText(record.usedCents))
    .replace('{limit}', moneyText(record.limitCents))

function CardUsageMark({ record, texts }: CreditCardCell) {
  return record.usage === 'ok' ? null : (
    <StatusBadge
      className="shrink-0"
      status={record.usage === 'over' ? 'error' : 'warning'}
    >
      {texts.limitLevels[record.usage]}
    </StatusBadge>
  )
}

function CardArchivedMark({ record, texts }: CreditCardCell) {
  return record.archived ? (
    <StatusBadge className="shrink-0" status="warning">
      {texts.archived}
    </StatusBadge>
  ) : null
}

function CardUsageCell(cell: CreditCardCell) {
  const { labels, record } = cell
  const text = limitUse(cell)
  return (
    <Stack className="w-full gap-1.5" gap="0">
      <Meter
        aria-label={labels.columns.usage}
        getAriaValueText={() => text}
        max={record.limitCents}
        value={record.usedCents}
      />
      <Stack
        align="center"
        className="min-w-0"
        direction="row"
        justify="between"
      >
        <Text
          aria-hidden="true"
          className="tabular-nums"
          foreground="muted"
          size="xs"
          truncate
        >
          {text}
        </Text>
        <CardUsageMark {...cell} />
      </Stack>
    </Stack>
  )
}

function CardInvoiceStateCell({ labels, record }: CreditCardCell) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.invoiceState}
      options={cardInvoiceOptions}
      value={record.invoiceState}
      variant="plain"
    />
  )
}

function CardHolderCell({ labels, record, texts }: CreditCardCell) {
  return (
    <PersonProperty
      ariaLabel={labels.columns.holder}
      options={housePersonOptions}
      placeholder={texts.noHolder}
      value={record.holderId}
      variant="plain"
    />
  )
}

function CreditCardCard(props: CollectionRecordProps<typeof cardsCollection>) {
  const { labels, onOpen, openLabel, record, rowMenu, texts, title } = props
  const text = limitUse(props)
  return (
    <Card
      className="h-full min-h-52"
      density="compact"
      render={<article aria-label={title} />}
    >
      <CardHeader className="gap-1">
        <CardTitle
          className="flex min-w-0 items-center gap-2 text-base leading-6"
          render={<h3 />}
        >
          <button
            aria-label={openLabel}
            className="min-w-0 truncate text-start outline-none after:absolute after:inset-0 after:rounded-[calc(var(--card-radius,var(--radius-lg))-1px)] focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset"
            onClick={onOpen}
            type="button"
          >
            {title}
          </button>
          <CardArchivedMark {...props} />
        </CardTitle>
        <CardDescription className="truncate tabular-nums">
          {cardCaption(props)}
        </CardDescription>
        <CardAction className="relative z-10">{rowMenu}</CardAction>
      </CardHeader>
      <CardPanel className="grid content-start gap-4">
        <Stack>
          <Meter
            getAriaValueText={() => text}
            max={record.limitCents}
            value={record.usedCents}
          >
            <Stack align="baseline" direction="row" gap="3" justify="between">
              <MeterLabel variant="caption">{labels.columns.usage}</MeterLabel>
              <MeterValue variant="caption">{() => text}</MeterValue>
            </Stack>
            <MeterTrack>
              <MeterIndicator />
            </MeterTrack>
          </Meter>
          <Stack
            align="center"
            className="min-h-5"
            direction="row"
            justify="between"
          >
            <Text className="tabular-nums" size="sm" weight="medium">
              {texts.available.replace(
                '{amount}',
                moneyText(record.availableCents),
              )}
            </Text>
            <CardUsageMark {...props} />
          </Stack>
        </Stack>
        <Stack className="gap-1.5 border-t pt-4" gap="0">
          <Stack align="baseline" direction="row" gap="3" justify="between">
            <Text foreground="muted" size="xs">
              {labels.columns.invoice}
            </Text>
            <Money cents={record.invoiceCents} />
          </Stack>
          <Stack
            align="center"
            className="gap-x-3 gap-y-1"
            direction="row"
            gap="0"
            justify="between"
            wrap
          >
            <CardInvoiceStateCell {...props} />
            <Text className="tabular-nums" foreground="muted" size="xs">
              {texts.closesOn.replace('{day}', dayText(record.closesOn, 'day'))}
              <span aria-hidden="true"> · </span>
              {texts.dueOn.replace('{day}', dayText(record.dueOn, 'day'))}
            </Text>
          </Stack>
        </Stack>
      </CardPanel>
      <CardFooter>
        <CardHolderCell {...props} />
      </CardFooter>
    </Card>
  )
}

const cardsParts = defineCollectionParts(cardsCollection, {
  cells: {
    available: ({ record }) => <Money cents={record.availableCents} />,
    closes: ({ labels, record }) => (
      <DayField label={labels.columns.closes} value={record.closesOn} />
    ),
    due: ({ labels, record }) => (
      <DayField
        label={labels.columns.due}
        overdue={record.invoiceState === 'overdue'}
        value={record.dueOn}
      />
    ),
    holder: CardHolderCell,
    invoice: ({ record }) => <Money cents={record.invoiceCents} />,
    invoiceState: CardInvoiceStateCell,
    title: (cell) => (
      <Stack className="min-w-0 gap-0.5" gap="0">
        <Stack align="center" className="min-w-0" direction="row">
          <Text className="min-w-0" size="sm" truncate weight="medium">
            {cell.record.title}
          </Text>
          <CardArchivedMark {...cell} />
        </Stack>
        <Text className="tabular-nums" foreground="muted" size="xs" truncate>
          {cardCaption(cell)}
        </Text>
      </Stack>
    ),
    usage: CardUsageCell,
  },
  icons: {
    amount: propertyIcons.amount,
    archive: ArchiveIcon,
    archived: ArchiveIcon,
    charge: propertyIcons.charge,
    date: propertyIcons.date,
    due: propertyIcons.due,
    edit: PencilSimpleIcon,
    limit: GaugeIcon,
    person: propertyIcons.person,
    settle: CheckCircleIcon,
    status: propertyIcons.status,
    unarchive: BoxArrowUpIcon,
  },
  records: { gallery: CreditCardCard },
})

/** For the credit cards of a house, as cards or a table: the limit in use, the invoice to act on and the days it closes and is due. */
export const Finance8 = meta.story({
  name: 'Finance8',
  parameters: { docs: { source: { inlineLimit: 900 } } },
  render: function Render({ onAction, onStateChange }) {
    const app = useAppRecords(
      initialCollectionState(cardsCollection),
      creditCards,
      cardsRules,
    )
    return (
      <Collection
        {...app.shown}
        catalogs={cardCatalogs}
        definition={cardsCollection}
        locale="pt-BR"
        onAction={(action) => {
          if (action.type === 'run' && action.action === 'pay')
            app.setRecords((current) =>
              current.map((card) =>
                action.ids.includes(card.id) ? paidCard(card) : card,
              ),
            )
          app.apply(action)
          onAction?.(action)
        }}
        onStateChange={(next, change) => {
          app.setState(next)
          onStateChange?.(next, change)
        }}
        parts={cardsParts}
      />
    )
  },
})

interface PurchasesOptions {
  readonly invoiceId: string
  readonly invoices: readonly CardInvoice[]
}

type PurchaseCell = CollectionCellProps<
  typeof purchasesCollection,
  PurchasesOptions
>

function InvoiceState({
  iconSize,
  state,
  texts,
}: {
  iconSize: string
  state: CardInvoice['state']
  texts: PurchaseCell['texts']
}) {
  const { icon: Icon, tone } = invoiceAppearance[state]
  return (
    <Stack
      align="center"
      className="min-w-0 gap-1.5"
      direction="row"
      gap="0"
      render={<span />}
    >
      <Icon
        aria-hidden="true"
        className={`shrink-0 ${iconSize} ${propertyToneClassName[tone]}`}
      />
      <span className="truncate">{texts.invoiceStates[state]}</span>
    </Stack>
  )
}

function CardInvoices({
  options,
  report,
  texts,
}: CollectionSlotProps<typeof purchasesCollection, PurchasesOptions>) {
  const { invoiceId, invoices } = options
  const chosen = invoices.find(({ id }) => id === invoiceId)
  const facts = chosen && [
    {
      label: texts.invoiceTotal.replace(
        '{month}',
        dayText(chosen.month, 'monthLong'),
      ),
      value: moneyText(chosen.totalCents),
    },
    {
      label: texts.invoiceState,
      value: (
        <InvoiceState iconSize="size-4.5" state={chosen.state} texts={texts} />
      ),
    },
    { label: texts.invoiceDue, value: dayText(chosen.dueOn, 'date') },
  ]
  return (
    <Widget density="medium" title={texts.invoices}>
      <ToggleGroup
        aria-label={texts.invoiceChoice}
        className="grid w-full grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-1"
        onValueChange={([next]) => {
          if (next) report({ event: 'invoice', payload: next, type: 'event' })
        }}
        value={[invoiceId]}
      >
        {invoices.map((invoice) => (
          <ToggleGroupItem
            className="h-auto min-w-0 flex-col items-start justify-start gap-0.5 px-3 py-2 sm:h-auto"
            key={invoice.id}
            value={invoice.id}
          >
            <Text foreground="inherit" size="xs">
              {dayText(invoice.month, 'month')}
            </Text>
            <span className="tabular-nums">
              {moneyText(invoice.totalCents)}
            </span>
            <Text className="max-w-full" foreground="inherit" size="xs">
              <InvoiceState
                iconSize="size-3.5"
                state={invoice.state}
                texts={texts}
              />
            </Text>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <Stack
        align="end"
        className="border-t pt-4"
        direction="row"
        gap="4"
        justify="between"
        wrap
      >
        <Stack
          className="min-w-0 gap-x-8 gap-y-3"
          direction="row"
          gap="0"
          render={<dl />}
          wrap
        >
          {facts?.map(({ label, value }) => (
            <Stack className="min-w-0" gap="1" key={label}>
              <Text foreground="muted" render={<dt />} size="sm">
                {label}
              </Text>
              <Text
                className="tabular-nums"
                render={<dd />}
                size="lg"
                weight="medium"
              >
                {value}
              </Text>
            </Stack>
          ))}
        </Stack>
        {chosen?.canPay ? (
          <Button
            onClick={() =>
              report({ event: 'pay', payload: invoiceId, type: 'event' })
            }
          >
            {texts.payInvoice}
          </Button>
        ) : null}
      </Stack>
    </Widget>
  )
}

function PurchaseInstallmentCell({ record, texts }: PurchaseCell) {
  const { installment } = record
  if (!installment) return null
  const write = (text: string) =>
    text
      .replace('{number}', String(installment.number))
      .replace('{count}', String(installment.count))
  return (
    <Text className="tabular-nums" size="sm">
      <span aria-hidden="true">{write(texts.installment)}</span>
      <span className="sr-only">{write(texts.installmentOf)}</span>
    </Text>
  )
}

const purchasesParts = defineCollectionParts<
  typeof purchasesCollection,
  PurchasesOptions
>(purchasesCollection, {
  cells: {
    amount: ({ record }) => <Money cents={record.amountCents} />,
    buyer: ({ labels, record, texts }) => (
      <PersonProperty
        ariaLabel={labels.columns.buyer}
        options={housePersonOptions}
        placeholder={texts.noBuyer}
        value={record.buyerId}
        variant="plain"
      />
    ),
    category: ({ labels, record, report, texts }) => (
      <SelectProperty
        allowEmpty
        ariaLabel={labels.columns.category}
        labels={{ emptyOption: texts.noCategory, fallback: texts.noValue }}
        onValueChange={(value) =>
          report({ field: 'categoryId', id: record.id, type: 'edit', value })
        }
        options={purchaseCategoryOptions}
        value={record.categoryId}
        variant="plain"
      />
    ),
    day: ({ labels, record }) => (
      <DayField label={labels.columns.day} value={record.day} />
    ),
    installment: PurchaseInstallmentCell,
    scope: ({ labels, record, report }) => (
      <SelectProperty
        ariaLabel={labels.columns.scope}
        onValueChange={(next) =>
          report({
            field: 'scope',
            id: record.id,
            type: 'edit',
            value: next === 'house' ? 'house' : 'private',
          })
        }
        options={purchaseScopeOptions}
        readOnly={!record.canShare}
        value={record.scope}
        variant="plain"
      />
    ),
    title: ({ record, texts }) => (
      <Stack align="center" className="min-w-0" direction="row">
        <TitleCell record={record} />
        {record.disputed ? (
          <StatusBadge className="shrink-0" status="warning">
            {texts.disputed}
          </StatusBadge>
        ) : null}
      </Stack>
    ),
  },
  icons: {
    amount: propertyIcons.amount,
    category: propertyIcons.category,
    date: propertyIcons.date,
    flag: FlagIcon,
    installment: ListNumbersIcon,
    person: propertyIcons.person,
    scope: UsersFourIcon,
  },
  options: { invoiceId: '', invoices: [] },
  slots: { beforeRecords: CardInvoices, toolbarEnd: ExportButton },
})

/** For the invoices of one credit card: the person picks a month and sorts its purchases, says whose each one is and disputes one. */
export const Finance9 = meta.story({
  name: 'Finance9',
  parameters: { docs: { source: { inlineLimit: 1000 } } },
  render: function Render({ onAction, onStateChange }) {
    const [invoiceId, setInvoiceId] = useState('2026-12')
    const [invoices, setInvoices] = useState(cardInvoices)
    const app = useAppRecords(
      initialCollectionState(purchasesCollection),
      cardPurchases,
      purchasesRules,
    )
    const { page, ...shown } = pageOfRecords(
      app.records.filter((purchase) => purchase.invoiceId === invoiceId),
      app.shown.state,
      purchasesRules,
    )
    return (
      <Collection
        {...shown}
        catalogs={purchaseCatalogs}
        definition={purchasesCollection}
        locale="pt-BR"
        onAction={(action) => {
          if (action.type === 'event' && action.event === 'invoice')
            setInvoiceId(action.payload)
          if (action.type === 'event' && action.event === 'pay')
            setInvoices((current) =>
              current.map((invoice) =>
                invoice.id === action.payload
                  ? { ...invoice, canPay: false, state: 'paid' }
                  : invoice,
              ),
            )
          if (action.type === 'run')
            app.patch(action.ids, { canDispute: false, disputed: true })
          app.apply(action)
          onAction?.(action)
        }}
        onStateChange={(next, change) => {
          app.setState(next)
          onStateChange?.(next, change)
        }}
        parts={{ ...purchasesParts, options: { invoiceId, invoices } }}
        state={{ ...app.shown.state, page }}
      />
    )
  },
})

interface BudgetOptions {
  readonly month: ReturnType<typeof budgetMonthOf>
}

type BudgetCell = CollectionCellProps<typeof budgetCollection, BudgetOptions>

type BudgetSlot = CollectionSlotProps<typeof budgetCollection, BudgetOptions>

function BudgetUsed({
  label,
  line,
  texts,
}: {
  label: string
  line: Pick<
    BudgetCell['record'],
    'plannedCents' | 'spentCents' | 'state' | 'usedShare'
  >
  texts: BudgetCell['texts']
}) {
  const { plannedCents, spentCents, state, usedShare } = line
  const percent = formatAmount(usedShare, {
    locale: 'pt-BR',
    maximumFractionDigits: 0,
    style: 'percent',
  })
  return (
    <Stack align="center" className="min-w-0" direction="row" gap="3">
      <Meter
        aria-label={label}
        className="w-20 shrink-0"
        getAriaValueText={() => texts.usedShare.replace('{share}', percent)}
        max={Math.max(plannedCents, 1)}
        value={spentCents}
      />
      <Text
        aria-hidden="true"
        className="w-10 shrink-0 tabular-nums"
        foreground="muted"
        size="xs"
      >
        {percent}
      </Text>
      {state === 'within' ? null : (
        <StatusBadge status={state === 'over' ? 'error' : 'warning'}>
          {texts.states[state]}
        </StatusBadge>
      )}
    </Stack>
  )
}

function BudgetMonth({ labels, options, texts }: BudgetSlot) {
  const { month } = options
  const { planned, spent, used } = labels.columns
  return (
    <Widget density="medium" title={dayText(month.month, 'monthLong')}>
      <StatList
        stats={[
          {
            id: 'planned',
            label: planned,
            value: moneyText(month.plannedCents),
          },
          { id: 'spent', label: spent, value: moneyText(month.spentCents) },
        ]}
      />
      <Stack
        align="center"
        className="gap-x-6 gap-y-2"
        direction="row"
        gap="0"
        justify="between"
        wrap
      >
        <BudgetUsed label={used} line={month} texts={texts} />
        <Text className="tabular-nums" render={<p />} size="sm" weight="medium">
          {month.leftCents < 0
            ? texts.overBy.replace('{amount}', moneyText(-month.leftCents))
            : texts.leftOf.replace('{amount}', moneyText(month.leftCents))}
        </Text>
      </Stack>
    </Widget>
  )
}

function BudgetSaveBar({ options, report, texts }: BudgetSlot) {
  const { unsaved } = options.month
  const count = unsaved === 1 ? 'one' : 'other'
  return (
    <Stack align="center" direction="row" gap="3" justify="between" wrap>
      <Text
        className="inline-flex items-center gap-1.5"
        foreground="muted"
        render={<output />}
        size="sm"
      >
        {unsaved === 0 ? (
          <>
            <CheckCircleIcon
              aria-hidden="true"
              className="size-4 text-success-foreground"
            />
            {texts.allSaved}
          </>
        ) : (
          <>
            <PencilSimpleIcon
              aria-hidden="true"
              className="size-4 text-warning-foreground"
            />
            {texts.unsavedChanges[count].replace('{count}', String(unsaved))}
          </>
        )}
      </Text>
      <Stack align="center" direction="row">
        <Button
          disabled={unsaved === 0}
          onClick={() =>
            report({ event: 'discard', payload: null, type: 'event' })
          }
          size="sm"
          variant="outline"
        >
          {texts.discard}
        </Button>
        <Button
          disabled={unsaved === 0}
          onClick={() =>
            report({ event: 'save', payload: null, type: 'event' })
          }
          size="sm"
        >
          {texts.save}
        </Button>
      </Stack>
    </Stack>
  )
}

function BudgetCopyButton({ report, texts }: BudgetSlot) {
  return (
    <ToolbarButton
      onClick={() =>
        report({ event: 'copyPrevious', payload: null, type: 'event' })
      }
      render={<Button variant="outline" />}
    >
      <CopyIcon aria-hidden="true" />
      <span className="max-sm:sr-only">{texts.copyPrevious}</span>
    </ToolbarButton>
  )
}

const plannedOf = (text: string) => {
  const cents = parseNumberPropertyValue(text, {
    fractionDigits: 2,
    locale: 'pt-BR',
  })
  return cents === null || Number.isNaN(cents) ? null : cents
}

function BudgetPlannedCell({ labels, record, report, texts }: BudgetCell) {
  const { changed, id, plannedCents } = record
  return (
    <Text
      className={
        changed ? 'w-full min-w-0 rounded-sm bg-warning/8' : 'w-full min-w-0'
      }
      leading="none"
      render={<div />}
      size="sm"
      weight="medium"
    >
      <EditableInputCell
        alignClassName="text-start"
        cellSelector='[data-slot="table-cell"]'
        columnId="plannedCents"
        meta={{
          formatValue: (text) => {
            const cents = plannedOf(text)
            return cents === null ? text : moneyText(cents)
          },
          label: labels.columns.planned,
          validate: (text) =>
            plannedOf(text) === null ? texts.plannedInvalid : undefined,
        }}
        numeric
        onValueChange={({ value }) => {
          const cents = plannedOf(value)
          if (cents !== null && cents !== plannedCents)
            report({ field: 'plannedCents', id, type: 'edit', value: cents })
        }}
        row={{ id, index: 0, original: record }}
        slot="data-table-input-cell"
        triggerAttribute="data-table-input-trigger"
        value={formatAmount(plannedCents / 100, {
          locale: 'pt-BR',
          maximumFractionDigits: 2,
          minimumFractionDigits: 2,
          style: 'decimal',
        })}
      />
      {changed ? <span className="sr-only">{texts.changed}</span> : null}
    </Text>
  )
}

const budgetParts = defineCollectionParts<
  typeof budgetCollection,
  BudgetOptions
>(budgetCollection, {
  cells: {
    left: ({ record, texts }) =>
      record.leftCents < 0 ? (
        <Text foreground="destructive" size="sm">
          {texts.overBy.replace('{amount}', moneyText(-record.leftCents))}
        </Text>
      ) : (
        <Money cents={record.leftCents} />
      ),
    planned: BudgetPlannedCell,
    spent: ({ record }) => <Money cents={record.spentCents} />,
    title: ({ record }) => (
      <Stack className="min-w-0 gap-0.5" gap="0">
        <TitleCell record={record} />
        {record.parent ? (
          <Text foreground="muted" size="xs" truncate>
            {record.parent}
          </Text>
        ) : null}
      </Stack>
    ),
    used: ({ labels, record, texts }) => (
      <BudgetUsed label={labels.columns.used} line={record} texts={texts} />
    ),
  },
  icons: { amount: propertyIcons.amount },
  options: { month: budgetMonthOf([]) },
  slots: {
    beforeRecords: BudgetMonth,
    footer: BudgetSaveBar,
    toolbarEnd: BudgetCopyButton,
  },
})

/** For the budget of a month by category: the planned amounts are edited in the table and saved or discarded together. */
export const Finance10 = meta.story({
  name: 'Finance10',
  parameters: { docs: { source: { inlineLimit: 700 } } },
  render: function Render({ onAction, onStateChange }) {
    const app = useAppRecords(
      initialCollectionState(budgetCollection),
      budgetLines,
      budgetRules,
    )
    return (
      <Collection
        {...app.shown}
        definition={budgetCollection}
        locale="pt-BR"
        onAction={(action) => {
          app.setRecords((current) => applyBudgetAction(current, action))
          onAction?.(action)
        }}
        onStateChange={(next, change) => {
          app.setState(next)
          onStateChange?.(next, change)
        }}
        parts={{
          ...budgetParts,
          options: { month: budgetMonthOf(app.records) },
        }}
      />
    )
  },
})

type GoalCell = CollectionCellProps<typeof goalsCollection>

function GoalSavedCell({ labels, record, texts }: GoalCell) {
  const amounts = texts.savedOf
    .replace('{saved}', moneyText(record.savedCents))
    .replace('{target}', moneyText(record.targetCents))
  const percent = formatAmount(record.share, {
    locale: 'pt-BR',
    maximumFractionDigits: 0,
    style: 'percent',
  })
  return (
    <Stack className="w-full min-w-0 gap-1.5" gap="0">
      <Meter
        aria-label={labels.columns.saved}
        getAriaValueText={() => `${percent}, ${amounts}`}
        max={record.targetCents}
        value={record.savedCents}
      />
      <Stack
        align="baseline"
        aria-hidden="true"
        className="tabular-nums"
        direction="row"
        gap="3"
        justify="between"
      >
        <Text foreground="muted" size="xs" truncate>
          {amounts}
        </Text>
        <Text foreground="muted" size="xs">
          {percent}
        </Text>
      </Stack>
    </Stack>
  )
}

function GoalMonthlyCell({ record, texts }: GoalCell) {
  return record.monthlyCents === null ? (
    <Text foreground="muted" size="sm">
      {texts.noValue}
    </Text>
  ) : (
    <Money cents={record.monthlyCents} />
  )
}

function GoalDateCell({ labels, record, texts }: GoalCell) {
  return record.endsOn === null ? (
    <Text foreground="muted" size="sm">
      {texts.noValue}
    </Text>
  ) : (
    <DateProperty
      ariaLabel={labels.columns.date}
      displayLabel={dayText(record.endsOn, 'date')}
      value={record.endsOn}
      variant="plain"
    />
  )
}

function GoalStateCell({ labels, record }: GoalCell) {
  const status = {
    late: 'warning',
    on_time: 'run',
    paused: 'plan',
    reached: 'success',
  } as const
  return (
    <StatusBadge status={status[record.state]}>
      {labels.options.state[record.state]}
    </StatusBadge>
  )
}

function GoalOwnerCell({ catalogs, labels, record, texts }: GoalCell) {
  const owner = catalogs.owners?.find(({ id }) => id === record.ownerId)
  if (owner?.icon)
    return (
      <Stack align="center" className="min-w-0" direction="row">
        <HouseIcon
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground"
        />
        <Text foreground="inherit" size="sm" truncate>
          {owner.label}
        </Text>
      </Stack>
    )
  return (
    <PersonProperty
      ariaLabel={labels.columns.owner}
      options={goalPersonOptions}
      placeholder={texts.unassigned}
      value={record.ownerId}
      variant="plain"
    />
  )
}

function GoalCard(props: CollectionRecordProps<typeof goalsCollection>) {
  const { labels, onOpen, openLabel, rowMenu, title, visibleColumns } = props
  const facts = (
    [
      { id: 'left', value: <Money cents={props.record.leftCents} /> },
      { id: 'monthly', value: <GoalMonthlyCell {...props} /> },
      { id: 'date', value: <GoalDateCell {...props} /> },
    ] as const
  ).filter(({ id }) => visibleColumns.includes(id))
  return (
    <Card
      className="h-full min-h-52"
      density="medium"
      render={<article aria-label={title} />}
    >
      <CardHeader>
        <CardTitle className="min-w-0 text-base leading-6" render={<h3 />}>
          <button
            aria-label={openLabel}
            className="line-clamp-2 max-w-full rounded-sm text-start outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={onOpen}
            type="button"
          >
            {title}
          </button>
        </CardTitle>
        {visibleColumns.includes('owner') ? (
          <CardDescription className="min-w-0">
            <GoalOwnerCell {...props} />
          </CardDescription>
        ) : null}
        <CardAction>
          <Stack align="center" direction="row">
            {visibleColumns.includes('state') ? (
              <GoalStateCell {...props} />
            ) : null}
            {rowMenu}
          </Stack>
        </CardAction>
      </CardHeader>
      <CardPanel className="grid content-start gap-4">
        <GoalSavedCell {...props} />
        <Stack className="text-sm" render={<dl />}>
          {facts.map(({ id, value }) => (
            <Stack
              align="center"
              className="min-w-0"
              direction="row"
              gap="3"
              justify="between"
              key={id}
            >
              <Text
                className="shrink-0"
                foreground="muted"
                render={<dt />}
                size="sm"
              >
                {labels.columns[id]}
              </Text>
              <dd className="min-w-0">{value}</dd>
            </Stack>
          ))}
        </Stack>
      </CardPanel>
    </Card>
  )
}

const goalsParts = defineCollectionParts(goalsCollection, {
  cells: {
    date: GoalDateCell,
    left: ({ record }) => <Money cents={record.leftCents} />,
    monthly: GoalMonthlyCell,
    owner: GoalOwnerCell,
    saved: GoalSavedCell,
    state: GoalStateCell,
    title: TitleCell,
  },
  icons: {
    amount: propertyIcons.amount,
    archive: ArchiveIcon,
    contribute: PiggyBankIcon,
    date: propertyIcons.date,
    edit: PencilSimpleIcon,
    house: HouseIcon,
    pause: PauseIcon,
    person: propertyIcons.person,
    resume: PlayIcon,
    status: propertyIcons.status,
  },
  records: { gallery: GoalCard },
})

/** For the savings goals of a family, as cards or a table: how much is saved, what is left and the amount a month that gets there in time. */
export const Finance11 = meta.story({
  name: 'Finance11',
  parameters: { docs: { source: { inlineLimit: 800 } } },
  render: function Render({ onAction, onStateChange }) {
    const app = useAppRecords(
      initialCollectionState(goalsCollection),
      savingsGoals,
      goalsRules,
    )
    return (
      <Collection
        {...app.shown}
        catalogs={goalCatalogs}
        definition={goalsCollection}
        locale="pt-BR"
        onAction={(action) => {
          if (action.type === 'run' && action.action === 'pause')
            app.patch(action.ids, { paused: true, state: 'paused' })
          if (action.type === 'run' && action.action === 'resume')
            app.patch(action.ids, { paused: false, state: 'on_time' })
          app.apply(action)
          onAction?.(action)
        }}
        onStateChange={(next, change) => {
          app.setState(next)
          onStateChange?.(next, change)
        }}
        parts={goalsParts}
      />
    )
  },
})

type HoldingCell = CollectionCellProps<typeof holdingsCollection>

const shareText = (share: number) =>
  formatAmount(share, {
    locale: 'pt-BR',
    maximumFractionDigits: 1,
    minimumFractionDigits: 1,
    style: 'percent',
  })

function HoldingReturnCell({ record, texts }: HoldingCell) {
  return (
    <Stack align="center" className="min-w-0" direction="row">
      <Amount
        className="font-medium"
        format={{ ...money, signDisplay: 'exceptZero' }}
        value={record.returnCents / 100}
      />
      <TrendIndicator
        format={{ locale: 'pt-BR', style: 'percent' }}
        labels={{ down: texts.loss, flat: texts.noReturn, up: texts.gain }}
        value={record.returnRatio}
      />
    </Stack>
  )
}

function HoldingShareCell({ labels, record }: HoldingCell) {
  const text = shareText(record.share)
  return (
    <Stack className="w-full max-w-32 gap-1.5" gap="0">
      <Meter
        aria-label={labels.columns.share}
        getAriaValueText={() => text}
        max={1}
        value={record.share}
      />
      <Text
        aria-hidden="true"
        className="tabular-nums"
        foreground="muted"
        size="xs"
      >
        {text}
      </Text>
    </Stack>
  )
}

function HoldingClassCell({
  column,
  group,
}: CollectionTableGroupProps<typeof holdingsCollection>) {
  const found = investmentClasses.find(({ id }) => id === group.value)
  if (!found || (column !== 'value' && column !== 'share')) return null
  return (
    <Text className="tabular-nums" size="sm" weight="semibold">
      {column === 'value'
        ? moneyText(found.valueCents)
        : shareText(found.share)}
    </Text>
  )
}

const holdingsParts = defineCollectionParts(holdingsCollection, {
  cells: {
    averagePrice: ({ record }) => <Money cents={record.averagePriceCents} />,
    price: ({ record }) => <Money cents={record.priceCents} />,
    quantity: ({ record }) => (
      <Amount
        format={{
          locale: 'pt-BR',
          maximumFractionDigits: 8,
          style: 'decimal',
        }}
        value={record.quantity}
      />
    ),
    return: HoldingReturnCell,
    share: HoldingShareCell,
    title: ({ record }) => (
      <Stack className="min-w-0 gap-0.5" gap="0">
        <Text size="sm" truncate weight="medium">
          {record.title}
        </Text>
        {record.ticker ? (
          <Text foreground="muted" size="xs" truncate>
            {record.ticker}
          </Text>
        ) : null}
      </Stack>
    ),
    value: ({ record }) => <Money cents={record.valueCents} />,
  },
  icons: { amount: propertyIcons.amount, income: CoinsIcon },
  slots: { tableGroup: HoldingClassCell, toolbarEnd: ExportButton },
})

/** For a portfolio grouped by class: what each asset cost, what it is worth now, the gain or the loss and its part of the whole. */
export const Finance12 = meta.story({
  name: 'Finance12',
  parameters: { docs: { source: { inlineLimit: 700 } } },
  render: function Render({ onAction, onStateChange }) {
    const app = useAppRecords(
      initialCollectionState(holdingsCollection),
      holdings,
      holdingsRules,
    )
    return (
      <Collection
        {...app.shown}
        catalogs={{ classes: investmentClasses }}
        definition={holdingsCollection}
        locale="pt-BR"
        onAction={(action) => {
          app.apply(action)
          onAction?.(action)
        }}
        onStateChange={(next, change) => {
          app.setState(next)
          onStateChange?.(next, change)
        }}
        parts={holdingsParts}
      />
    )
  },
})

interface WishesOptions {
  readonly totals: ReturnType<typeof wishTotalsOf>
}

type WishCell = CollectionCellProps<typeof wishesCollection, WishesOptions>

function WishVotes({
  record,
  report,
  texts,
}: Pick<WishCell, 'record' | 'report' | 'texts'>) {
  const { canVote, id, myVote, title, votesAgainst, votesFor } = record
  if (!canVote)
    return (
      <Stack
        align="center"
        className="tabular-nums"
        direction="row"
        gap="3"
        render={<span />}
      >
        <span className="sr-only">
          {texts.votes
            .replace('{for}', String(votesFor))
            .replace('{against}', String(votesAgainst))}
        </span>
        <Text aria-hidden="true" className="flex items-center gap-1" size="sm">
          <ThumbsUpIcon className="size-4" />
          {votesFor}
        </Text>
        <Text aria-hidden="true" className="flex items-center gap-1" size="sm">
          <ThumbsDownIcon className="size-4" />
          {votesAgainst}
        </Text>
      </Stack>
    )
  const nameOf = (text: string, count: number) =>
    text.replace('{label}', title).replace('{count}', String(count))
  return (
    <ToggleGroup
      aria-label={texts.votesOf.replace('{label}', title)}
      onValueChange={([vote]) =>
        report({
          field: 'myVote',
          id,
          type: 'edit',
          value: vote === 'for' || vote === 'against' ? vote : null,
        })
      }
      size="sm"
      value={myVote ? [myVote] : []}
    >
      <ToggleGroupItem aria-label={nameOf(texts.voteFor, votesFor)} value="for">
        <ThumbsUpIcon
          aria-hidden="true"
          weight={myVote === 'for' ? 'fill' : 'regular'}
        />
        <span className="tabular-nums">{votesFor}</span>
      </ToggleGroupItem>
      <ToggleGroupItem
        aria-label={nameOf(texts.voteAgainst, votesAgainst)}
        value="against"
      >
        <ThumbsDownIcon
          aria-hidden="true"
          weight={myVote === 'against' ? 'fill' : 'regular'}
        />
        <span className="tabular-nums">{votesAgainst}</span>
      </ToggleGroupItem>
    </ToggleGroup>
  )
}

const hasVotes = ({ canVote, votesAgainst, votesFor }: WishCell['record']) =>
  canVote || votesFor + votesAgainst > 0

function WishLink({ record, texts }: Pick<WishCell, 'record' | 'texts'>) {
  return (
    <IconLabelProperty
      ariaLabel={record.title}
      icon={propertyIcons.link}
      label={texts.openLink}
      render={<a href={record.url} rel="noreferrer" target="_blank" />}
      variant="plain"
    />
  )
}

function WishStageCell({ labels, record, report }: WishCell) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.stage}
      onValueChange={(next) => {
        const option = wishStageOptions.find(({ value }) => value === next)
        if (option)
          report({
            field: 'stage',
            id: record.id,
            type: 'edit',
            value: option.value,
          })
      }}
      options={wishStageOptions}
      value={record.stage}
      variant="plain"
    />
  )
}

function WishPriorityCell({ labels, record, report }: WishCell) {
  const { none } = labels.options.priority
  return (
    <SelectProperty
      allowEmpty
      ariaLabel={labels.columns.priority}
      labels={{ emptyOption: none }}
      onValueChange={(next) =>
        report({
          field: 'priority',
          id: record.id,
          type: 'edit',
          value:
            wishPriorityOptions.find(({ value }) => value === next)?.value ??
            null,
        })
      }
      options={wishPriorityOptions}
      placeholder={none}
      value={record.priority}
      variant="plain"
    />
  )
}

function WishWaitingCell({ record, texts }: WishCell) {
  const { waitedEnough, waitingDays } = record
  return (
    <Stack
      align="center"
      className="min-w-0 gap-x-1.5 tabular-nums"
      direction="row"
      gap="0"
      render={<span />}
      wrap
    >
      <span>
        {texts.waiting[waitingDays === 1 ? 'one' : 'other'].replace(
          '{count}',
          String(waitingDays),
        )}
      </span>
      {waitedEnough ? (
        <Stack
          align="center"
          className="text-muted-foreground"
          direction="row"
          gap="1"
          render={<span />}
        >
          <SealCheckIcon aria-hidden="true" className="size-3.5" />
          {texts.waitedEnough}
        </Stack>
      ) : null}
    </Stack>
  )
}

function WishCard(
  props: CollectionRecordProps<typeof wishesCollection, WishesOptions>,
) {
  const { record, report, texts } = props
  const voted = hasVotes(record)
  return (
    <CollectionKanbanCard
      {...props}
      caption={moneyText(record.priceCents)}
      footer={
        voted || record.url ? (
          <>
            {voted ? (
              <KanbanCardControl>
                <WishVotes record={record} report={report} texts={texts} />
              </KanbanCardControl>
            ) : null}
            {record.url ? (
              <KanbanCardControl className="ms-auto">
                <WishLink record={record} texts={texts} />
              </KanbanCardControl>
            ) : null}
          </>
        ) : null
      }
    />
  )
}

function WishStageTotal({
  group,
  options,
  texts,
}: CollectionKanbanGroupProps<typeof wishesCollection, WishesOptions>) {
  const total = options.totals[group.value ?? '']
  return total ? (
    <Text className="me-1 tabular-nums" foreground="muted" size="xs">
      <span className="sr-only">{texts.columnTotal} </span>
      {moneyText(total)}
    </Text>
  ) : null
}

const wishesParts = defineCollectionParts<
  typeof wishesCollection,
  WishesOptions
>(wishesCollection, {
  cells: {
    added: ({ labels, record }) => (
      <DayField label={labels.columns.added} value={record.addedOn} />
    ),
    affordable: ({ labels, record }) => (
      <DayField label={labels.columns.affordable} value={record.affordableOn} />
    ),
    link: ({ record, texts }) =>
      record.url ? <WishLink record={record} texts={texts} /> : texts.noValue,
    price: ({ record }) => <Money cents={record.priceCents} />,
    priority: WishPriorityCell,
    scope: ({ labels, record }) => (
      <SelectProperty
        ariaLabel={labels.columns.scope}
        options={wishScopeOptions}
        value={record.scope}
        variant="plain"
      />
    ),
    stage: WishStageCell,
    title: TitleCell,
    votes: ({ record, report, texts }) =>
      hasVotes(record) ? (
        <WishVotes record={record} report={report} texts={texts} />
      ) : (
        texts.noValue
      ),
    waiting: WishWaitingCell,
    wantedBy: ({ labels, record, texts }) => (
      <PersonProperty
        ariaLabel={labels.columns.wantedBy}
        options={housePersonOptions}
        placeholder={texts.noOwner}
        value={record.wantedById}
        variant="plain"
      />
    ),
  },
  icons: {
    amount: propertyIcons.amount,
    buy: ShoppingBagIcon,
    date: propertyIcons.date,
    drop: XIcon,
    goal: TargetIcon,
    link: propertyIcons.link,
    person: propertyIcons.person,
    priority: propertyIcons.priority,
    scope: HouseIcon,
    status: propertyIcons.status,
    votes: ThumbsUpIcon,
    waiting: HourglassIcon,
  },
  options: { totals: {} },
  records: { kanban: WishCard },
  slots: { kanbanGroup: WishStageTotal },
})

/** For what a house wants to buy, as a board by stage of the decision or a table: the price, the votes, when the free money pays for it and how long it has waited. */
export const Finance13 = meta.story({
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  name: 'Finance13',
  parameters: { docs: { source: { inlineLimit: 1100 } } },
  render: function Render({ onAction, onStateChange }) {
    const app = useAppRecords(
      initialCollectionState(wishesCollection),
      wishes,
      wishesRules,
    )
    return (
      <Collection
        {...app.shown}
        catalogs={wishCatalogs}
        definition={wishesCollection}
        locale="pt-BR"
        onAction={(action) => {
          app.setRecords((current) => applyWishAction(current, action))
          onAction?.(action)
        }}
        onStateChange={(next, change) => {
          app.setState(next)
          onStateChange?.(next, change)
        }}
        parts={{
          ...wishesParts,
          options: { totals: wishTotalsOf(app.shown.records) },
        }}
      />
    )
  },
})
