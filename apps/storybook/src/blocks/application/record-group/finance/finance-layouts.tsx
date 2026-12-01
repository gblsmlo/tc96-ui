import {
  ArrowDownLeftIcon,
  ArrowsLeftRightIcon,
  ArrowUpRightIcon,
} from '@phosphor-icons/react'
import {
  FinanceRecordDialog,
  type FinanceRecordDialogEntryType,
  financeRecordDialogLabelsPtBr,
} from '@tc96/ui/blocks/application/record-dialog/finance'
import { RecordGroupFinance2 } from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-2'
import { RecordGroupFinance4 } from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-4'
import { RecordGroupFinance5 } from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-5'
import type { RecordGroupAddItem } from '@tc96/ui/patterns/records/group/core'
import { useState } from 'react'
import {
  lawtechAccounts,
  lawtechCases,
  lawtechCaseTarget,
  lawtechCategories,
  lawtechClients,
  lawtechContracts,
  lawtechCostCenters,
  lawtechCurrentUserId,
  lawtechLawsuit,
  lawtechOwners,
  lawtechSucumbenciaPayers,
} from '../../record-dialog/finance/fixtures/lawtech.ts'
import {
  financeRecordDialogTimeZone,
  financeRecordDialogToday,
} from '../../record-dialog/finance/fixtures/shared.ts'
import { alvaraLabels, alvaras } from '../fixtures/alvaras.ts'
import { caseExpenseLabels, caseExpenses } from '../fixtures/case-expenses.ts'
import {
  financeEntries,
  financeEntryLabels,
} from '../fixtures/finance-entries.tsx'

export interface FinanceWithDialogProps {
  onAdd?: (itemId?: string) => void
  onSave?: () => void
}

export function ComposedCaseExpensesWithDialog({
  onAdd,
  onSave,
}: Readonly<FinanceWithDialogProps>) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <RecordGroupFinance4
        expenses={caseExpenses}
        labels={caseExpenseLabels}
        onAdd={(itemId) => {
          onAdd?.(itemId)
          setOpen(true)
        }}
        onOpen={() => undefined}
        variant="plain"
      />
      <FinanceRecordDialog
        accounts={lawtechAccounts}
        categories={lawtechCategories}
        category="lawtech"
        context="caseExpenses"
        costCenters={lawtechCostCenters}
        labels={financeRecordDialogLabelsPtBr}
        onOpenChange={setOpen}
        onSave={onSave ?? (() => undefined)}
        open={open}
        target={lawtechCaseTarget}
        timeZone={financeRecordDialogTimeZone}
        today={financeRecordDialogToday}
      />
    </>
  )
}

export function ComposedAlvarasWithDialog({
  onAdd,
  onSave,
}: Readonly<FinanceWithDialogProps>) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <RecordGroupFinance5
        alvaras={alvaras}
        labels={alvaraLabels}
        onAdd={(itemId) => {
          onAdd?.(itemId)
          setOpen(true)
        }}
        onOpen={() => undefined}
        variant="plain"
      />
      <FinanceRecordDialog
        accounts={lawtechAccounts}
        category="lawtech"
        context="alvaras"
        labels={financeRecordDialogLabelsPtBr}
        lawsuit={lawtechLawsuit}
        onOpenChange={setOpen}
        onPreview={() => undefined}
        onSave={onSave ?? (() => undefined)}
        open={open}
        sucumbenciaPayers={lawtechSucumbenciaPayers}
        timeZone={financeRecordDialogTimeZone}
        today={financeRecordDialogToday}
      />
    </>
  )
}

export const entryAddItems: readonly (RecordGroupAddItem & {
  id: FinanceRecordDialogEntryType
})[] = [
  {
    icon: <ArrowDownLeftIcon aria-hidden="true" />,
    id: 'income',
    label: 'Receita',
  },
  {
    icon: <ArrowUpRightIcon aria-hidden="true" />,
    id: 'expense',
    label: 'Despesa',
  },
  {
    icon: <ArrowsLeftRightIcon aria-hidden="true" />,
    id: 'transfer',
    label: 'Transferência',
  },
]

const isEntryKind = (
  itemId: string | undefined,
): itemId is FinanceRecordDialogEntryType =>
  entryAddItems.some(({ id }) => id === itemId)

export function ComposedEntriesWithDialog({
  onAdd,
  onSave,
}: Readonly<FinanceWithDialogProps>) {
  const [open, setOpen] = useState(false)
  const [kind, setKind] = useState<FinanceRecordDialogEntryType>('income')

  return (
    <>
      <RecordGroupFinance2
        addItems={entryAddItems}
        entries={financeEntries}
        labels={financeEntryLabels}
        onAdd={(itemId) => {
          onAdd?.(itemId)
          if (!isEntryKind(itemId)) return
          setKind(itemId)
          setOpen(true)
        }}
        onOpen={() => undefined}
        variant="plain"
      />
      <FinanceRecordDialog
        accounts={lawtechAccounts}
        cases={lawtechCases}
        categories={lawtechCategories}
        category="lawtech"
        clients={lawtechClients}
        context="entries"
        contracts={lawtechContracts}
        costCenters={lawtechCostCenters}
        currentUserId={lawtechCurrentUserId}
        kind={kind}
        labels={financeRecordDialogLabelsPtBr}
        onOpenChange={setOpen}
        onSave={onSave ?? (() => undefined)}
        open={open}
        owners={lawtechOwners}
        timeZone={financeRecordDialogTimeZone}
        today={financeRecordDialogToday}
      />
    </>
  )
}
