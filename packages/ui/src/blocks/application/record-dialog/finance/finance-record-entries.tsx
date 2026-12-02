import { useMemo, useState } from 'react'
import { accountOptions, accountsForRole, defaultAccountId } from './accounts'
import { normalizeFinanceRecordDays } from './calendar-day'
import { financeEntriesRecordDialog } from './contexts/entries'
import { FinanceRecordForm } from './finance-record-form'
import { FinanceRecordSchedule } from './finance-record-schedule'
import { resolveFinanceRecordDialogLabels } from './labels'
import { type FinanceRecordDraft, toPropertyOptions } from './options'
import type {
  FinanceRecordDialogEntriesProps,
  FinanceRecordDialogEntryType,
  FinanceRecordDialogEntryValues,
} from './types'
import { useGeneration } from './use-generation'
import { toEntryValues } from './values'

const carriedFields = [
  'amountCents',
  'caseId',
  'costCenterId',
  'dueOn',
  'ownerId',
  'title',
] as const

const carriedOf = (draft: FinanceRecordDraft): FinanceRecordDraft =>
  Object.fromEntries(
    carriedFields.map((field) => [field, draft[field] ?? null]),
  )

export function FinanceRecordEntries(
  props: Readonly<FinanceRecordDialogEntriesProps>,
) {
  const {
    accounts,
    categories,
    category,
    className,
    clients,
    currency = 'BRL',
    currentUserId,
    emptyCategory,
    initialValues,
    kind: kindProp,
    kinds,
    labels: labelsProp,
    locale = 'pt-BR',
    onChange,
    onKindChange,
    onOpenChange,
    onSave,
    open,
    owners,
    schedule,
    timeZone,
    today,
    values,
  } = props
  const lawtech = props.category === 'lawtech' ? props : null
  const cases = lawtech?.cases
  const contracts = lawtech?.contracts
  const costCenters = lawtech?.costCenters
  const labels = useMemo(
    () => resolveFinanceRecordDialogLabels(labelsProp),
    [labelsProp],
  )
  const generation = useGeneration(open, values)
  const mode = values ? 'edit' : 'create'
  const [chosen, setChosen] = useState<{
    from: FinanceRecordDialogEntryType
    kind: FinanceRecordDialogEntryType
    carried: FinanceRecordDraft
  } | null>(null)
  const kind =
    kinds && mode === 'create' && chosen?.from === kindProp
      ? chosen.kind
      : kindProp
  const switched = chosen?.from === kindProp
  const scheduled = Boolean(schedule) && kind === 'income' && mode === 'create'
  const catalogs = useMemo(
    () => ({
      accounts: accountOptions(
        accountsForRole(accounts, kind === 'income' ? 'income' : 'expense'),
        labels,
      ),
      destinationAccounts: accountOptions(
        accountsForRole(accounts, 'destination'),
        labels,
      ),
      originAccounts: accountOptions(
        accountsForRole(accounts, 'origin'),
        labels,
      ),
      cases: toPropertyOptions(cases),
      categories: toPropertyOptions(
        categories.filter(
          ({ direction }) =>
            kind === 'transfer' || !direction || direction === kind,
        ),
      ),
      clients: toPropertyOptions(clients),
      contracts: toPropertyOptions(contracts),
      costCenters: toPropertyOptions(costCenters),
      kinds: (kinds ?? []).map((value) => ({
        label: labels.entryTypes[value],
        value,
      })),
      feeTypes: (values?.feeType === 'success'
        ? (['contractual', 'success', 'sucumbencia'] as const)
        : (['contractual', 'sucumbencia'] as const)
      ).map((value) => ({
        label: labels.feeTypes[value],
        value,
      })),
      owners,
    }),
    [
      accounts,
      cases,
      categories,
      clients,
      contracts,
      costCenters,
      kind,
      kinds,
      labels,
      owners,
      values?.feeType,
    ],
  )
  const initial = useMemo<FinanceRecordDraft>(
    () =>
      normalizeFinanceRecordDays(
        {
          accountId:
            kind === 'transfer'
              ? null
              : defaultAccountId(
                  accountsForRole(
                    accounts,
                    kind === 'income' ? 'income' : 'expense',
                  ),
                ),
          amountCents: null,
          caseId: null,
          categoryId:
            catalogs.categories.length === 1
              ? (catalogs.categories[0]?.value ?? null)
              : null,
          clientId: null,
          contractId: null,
          costCenterId: null,
          counterpartAccountId: null,
          dueOn: today,
          feeType: 'contractual',
          installments: 1,
          ownerId: currentUserId ?? null,
          title: '',
          ...(switched ? chosen?.carried : initialValues),
          ...values,
        },
        ['dueOn'],
        timeZone,
      ),
    [
      accounts,
      catalogs.categories,
      currentUserId,
      chosen?.carried,
      initialValues,
      kind,
      switched,
      timeZone,
      today,
      values,
    ],
  )
  const baseDefinition = financeEntriesRecordDialog[category][kind]
  const hidden = useMemo(
    () =>
      new Set<string>([
        ...(mode === 'edit' ? ['installments'] : []),
        ...(scheduled ? ['amountCents', 'dueOn', 'installments'] : []),
      ]),
    [mode, scheduled],
  )
  const definition = useMemo(
    () =>
      hidden.size === 0
        ? baseDefinition
        : {
            ...baseDefinition,
            rows: baseDefinition.rows.filter(({ id }) => !hidden.has(id)),
          },
    [baseDefinition, hidden],
  )
  const formDefinition = useMemo(
    () => (scheduled ? { ...definition, headlineOptional: true } : definition),
    [definition, scheduled],
  )
  const format = { currency, locale, timeZone, today }

  return (
    <FinanceRecordForm
      catalogs={catalogs}
      className={className}
      definition={formDefinition}
      emptyCatalogs={
        emptyCategory && kind !== 'transfer'
          ? { categories: emptyCategory(kind) }
          : undefined
      }
      format={format}
      formId={kind}
      headlinePlaceholder={scheduled ? schedule?.titlePlaceholder : undefined}
      initial={initial}
      resetKey={`${category}-${kind}-${generation}`}
      labels={labels}
      leading={
        kinds && kinds.length > 1 && mode === 'create'
          ? {
              onChange: (next, current) => {
                const nextKind = kinds.find((item) => item === next)
                if (!nextKind || nextKind === kind) return
                setChosen({
                  carried: carriedOf(current),
                  from: kindProp,
                  kind: nextKind,
                })
                onKindChange?.(nextKind)
              },
              row: {
                catalog: 'kinds',
                control: 'select',
                id: 'type',
                labelId: 'type',
              },
              value: kind,
            }
          : undefined
      }
      mode={mode}
      onDraftChange={
        onChange
          ? (draft, field) =>
              onChange(
                draft as Partial<FinanceRecordDialogEntryValues>,
                field as keyof FinanceRecordDialogEntryValues,
              ) as FinanceRecordDraft | undefined
          : undefined
      }
      onOpenChange={onOpenChange}
      onSubmit={(draft) =>
        onSave(toEntryValues(formDefinition, kind, draft, values), {
          mode,
          type: kind,
        })
      }
      open={open}
      submitLocked={scheduled && Boolean(schedule?.invalid)}
    >
      {scheduled && schedule ? (
        <FinanceRecordSchedule
          format={format}
          labels={labels}
          schedule={schedule}
        />
      ) : null}
    </FinanceRecordForm>
  )
}
