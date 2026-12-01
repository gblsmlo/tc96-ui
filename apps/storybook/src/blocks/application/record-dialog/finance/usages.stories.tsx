import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  FinanceRecordDialog,
  type FinanceRecordDialogAlvaraDivision,
  type FinanceRecordDialogAlvaraValues,
  type FinanceRecordDialogCaseExpenseValues,
  type FinanceRecordDialogEntryType,
  type FinanceRecordDialogEntryValues,
  financeRecordDialogLabelsPtBr,
} from '@tc96/ui/blocks/application/record-dialog/finance'
import type { RecordGroupFinance2Entry } from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-2'
import { RecordGroupFinance2 } from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-2'
import type { RecordGroupFinance4Expense } from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-4'
import { RecordGroupFinance4 } from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-4'
import type { RecordGroupFinance5Alvara } from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-5'
import { RecordGroupFinance5 } from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-5'
import { parseCalendarDateKey } from '@tc96/ui/helpers/calendar-date'
import { formatDate } from '@tc96/ui/helpers/date'
import { formatAmount } from '@tc96/ui/helpers/format'
import { useState } from 'react'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'
import { entryAddItems } from '../../record-group/finance/finance-layouts.tsx'
import { alvaraLabels, alvaras } from '../../record-group/fixtures/alvaras.ts'
import {
  caseExpenseLabels,
  caseExpenses,
} from '../../record-group/fixtures/case-expenses.ts'
import {
  financeEntries,
  financeEntryLabels,
} from '../../record-group/fixtures/finance-entries.tsx'
import { shellDecorators } from '../../record-group/fixtures/shell.tsx'
import { useAlvaraConsumer } from './finance-record-dialog-layouts.tsx'
import {
  choose,
  closed,
  dialogNamed,
  divisionOf,
  submitOf,
  typeInto,
  typeText,
} from './finance-record-dialog-plays.ts'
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
} from './fixtures/lawtech.ts'
import {
  financeRecordDialogTimeZone,
  financeRecordDialogToday,
} from './fixtures/shared.ts'

const meta = {
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Finance/Usages',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

const format = {
  timeZone: financeRecordDialogTimeZone,
  today: financeRecordDialogToday,
}

const money = (cents: number) =>
  formatAmount(cents / 100, { currency: 'BRL', locale: 'pt-BR' })

const dayLabel = (day: string) => {
  const date = parseCalendarDateKey(day)
  return date ? formatDate(date, 'day', { locale: 'pt-BR' }) : day
}

const describe = (story: string) => ({ docs: { description: { story } } })

const attachReceipt = { id: 'attach-receipt', label: 'Adicionar comprovante' }

const expenseOf = (
  values: FinanceRecordDialogCaseExpenseValues,
  id: string,
): RecordGroupFinance4Expense => ({
  actions: [attachReceipt],
  amount: money(values.amountCents),
  date: values.dueOn ?? financeRecordDialogToday,
  dateLabel: dayLabel(values.dueOn ?? financeRecordDialogToday),
  description: values.title,
  id,
  receipts: values.receipts.length,
  reimbursement: values.reimbursable ? 'reimbursable' : undefined,
})

function CaseExpensesUsage() {
  const [open, setOpen] = useState(false)
  const [rows, setRows] = useState(caseExpenses)

  return (
    <>
      <RecordGroupFinance4
        expenses={rows}
        labels={caseExpenseLabels}
        onAdd={() => setOpen(true)}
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
        onSave={(values) =>
          setRows((current) => [
            expenseOf(values, `expense-${current.length + 1}`),
            ...current,
          ])
        }
        open={open}
        target={lawtechCaseTarget}
        {...format}
      />
    </>
  )
}

export const CaseExpensesGroup: Story = {
  parameters: describe(
    'The case expenses group, whose Adicionar despesa action opens the `caseExpenses` context. The consumer turns the saved values into a row and puts it on top of the list.',
  ),
  render: () => <CaseExpensesUsage />,
  play: async ({ canvasElement }) => {
    const group = await within(canvasElement).findByRole('region', {
      name: /^Despesas do caso/,
    })

    await expect(within(group).queryByText('Cartório de registro')).toBeNull()
    await userEvent.click(
      within(group).getByRole('button', { name: 'Adicionar despesa' }),
    )

    const dialog = await dialogNamed('Nova despesa')
    await typeText(dialog, 'Descrição', 'Cartório de registro')
    await typeInto(dialog, 'Valor', '342,80')
    await userEvent.click(submitOf(dialog, 'Adicionar despesa'))
    await closed()

    await expect(
      await within(group).findByText('Cartório de registro'),
    ).toBeVisible()
    await expect(within(group).getByText('R$ 342,80')).toBeVisible()
  },
}

const alvaraOf = (
  values: FinanceRecordDialogAlvaraValues,
  division: FinanceRecordDialogAlvaraDivision,
  id: string,
): RecordGroupFinance5Alvara => {
  const day = dayLabel(values.receivedOn)
  return {
    actions: [{ destructive: true, id: 'reverse', label: 'Estornar alvará' }],
    amount: money(values.amountCents),
    id,
    lines: [
      {
        amount: money(division.successFee.amountCents),
        dateLabel: day,
        id: `${id}-fee`,
        kind: 'success_fee',
      },
      ...division.reimbursements.map((item) => ({
        amount: money(item.amountCents),
        dateLabel: day,
        id: `${id}-${item.entryId}`,
        kind: 'reimbursement' as const,
      })),
      ...(division.sucumbencia
        ? [
            {
              amount: money(division.sucumbencia.amountCents),
              dateLabel: day,
              id: `${id}-sucumbencia`,
              kind: 'sucumbencia' as const,
            },
          ]
        : []),
      {
        amount: money(division.remainder.amountCents),
        dateLabel: dayLabel(division.remainder.dueOn),
        id: `${id}-client`,
        kind: 'client_payment',
      },
    ],
    number: values.alvaraNumber,
    receivedAt: values.receivedOn,
    receivedLabel: day,
  }
}

function AlvarasUsage() {
  const [open, setOpen] = useState(false)
  const [rows, setRows] = useState(alvaras)
  const consumer = useAlvaraConsumer()

  return (
    <>
      <RecordGroupFinance5
        alvaras={rows}
        labels={alvaraLabels}
        onAdd={() => setOpen(true)}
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
        onSave={(values, division) =>
          setRows((current) => [
            alvaraOf(values, division, `alvara-${current.length + 1}`),
            ...current,
          ])
        }
        open={open}
        previewDelayMs={60}
        sucumbenciaPayers={lawtechSucumbenciaPayers}
        {...consumer}
        {...format}
      />
    </>
  )
}

export const AlvarasGroup: Story = {
  parameters: describe(
    'The alvarás group, whose Registrar alvará action opens the `alvaras` context. The consumer answers the division and, on Confirmar divisão, turns the reviewed division into the lines of a new alvará.',
  ),
  render: () => <AlvarasUsage />,
  play: async ({ canvasElement }) => {
    const group = await within(canvasElement).findByRole('region', {
      name: /^Alvarás/,
    })

    await userEvent.click(
      within(group).getByRole('button', { name: 'Registrar alvará' }),
    )

    const dialog = await dialogNamed('Registrar alvará')
    await typeInto(dialog, 'Valor', '100.000,00')
    await typeInto(dialog, 'Número do alvará', '2026/0512')
    await divisionOf(dialog)
    await waitFor(() =>
      expect(submitOf(dialog, 'Confirmar divisão')).toBeEnabled(),
    )
    await userEvent.click(submitOf(dialog, 'Confirmar divisão'))
    await closed()

    await expect(
      await within(group).findByRole('button', { name: 'Alvará 2026/0512' }),
    ).toBeVisible()
  },
}

const entryOf = (
  values: FinanceRecordDialogEntryValues,
  type: FinanceRecordDialogEntryType,
  id: string,
): RecordGroupFinance2Entry => ({
  amount: money(values.amountCents),
  description: values.title,
  direction: type === 'income' ? 'income' : 'expense',
  dueAt: values.dueOn,
  dueLabel: dayLabel(values.dueOn),
  id,
  status: 'pending',
})

function EntriesUsage() {
  const [open, setOpen] = useState(false)
  const [kind, setKind] = useState<FinanceRecordDialogEntryType>('income')
  const [rows, setRows] = useState(financeEntries)

  return (
    <>
      <RecordGroupFinance2
        addItems={entryAddItems.filter(({ id }) => id !== 'transfer')}
        entries={rows}
        labels={financeEntryLabels}
        onAdd={(itemId) => {
          if (itemId !== 'income' && itemId !== 'expense') return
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
        onSave={(values, { type }) =>
          setRows((current) => [
            entryOf(values, type, `entry-${current.length + 1}`),
            ...current,
          ])
        }
        open={open}
        owners={lawtechOwners}
        {...format}
      />
    </>
  )
}

export const EntriesGroup: Story = {
  parameters: describe(
    'The entries group, whose Novo lançamento menu offers Receita and Despesa and passes the chosen one as the `kind` of the `entries` context. The consumer turns the saved entry into a pending row.',
  ),
  render: () => <EntriesUsage />,
  play: async ({ canvasElement }) => {
    const group = await within(canvasElement).findByRole('region', {
      name: /^Lançamentos/,
    })

    await userEvent.click(
      within(group).getByRole('button', { name: 'Novo lançamento' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Receita' }),
    )

    const dialog = await dialogNamed('Novo lançamento')
    await typeText(dialog, 'Descrição', 'Consultoria avulsa de dezembro')
    await typeInto(dialog, 'Valor', '2.800,00')
    await choose(dialog, 'Cliente', 'Orion Tecnologia Ltda.')
    await choose(dialog, 'Contrato', 'Contrato de consultoria 2026/003')
    await choose(dialog, 'Categoria', 'Honorários')
    await userEvent.click(submitOf(dialog, 'Criar receita'))
    await closed()

    await expect(
      await within(group).findByText('Consultoria avulsa de dezembro'),
    ).toBeVisible()
  },
}
