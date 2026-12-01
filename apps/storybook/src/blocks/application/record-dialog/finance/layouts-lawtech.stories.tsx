import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ComposedAlvarasDialog,
  ComposedCaseExpensesDialog,
  ComposedClientMoneyDialog,
  ComposedEntriesDialog,
} from './finance-record-dialog-layouts.tsx'

const meta = {
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Finance/Layouts/LawTech',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

const describe = (story: string) => ({ docs: { description: { story } } })

export const Income: Story = {
  name: 'Receita',
  parameters: describe(
    'The description first, then the amount, the due date, the client, the contract, the fee type, the case, the category, the cost center, the account, the owner and the installments. A contract makes the entry a `fee`; without one it is `other_income`.',
  ),
  render: () => <ComposedEntriesDialog category="lawtech" kind="income" />,
}

export const IncomeEdit: Story = {
  name: 'Receita (edição)',
  parameters: describe(
    'The income form filled from `values`, under the edit title and action, with no installments. Choose it to change an entry that exists.',
  ),
  render: () => (
    <ComposedEntriesDialog category="lawtech" editing kind="income" />
  ),
}

export const Expense: Story = {
  name: 'Despesa',
  parameters: describe(
    'The income form with the case in place of the client and the contract, and only the expense categories. The account list also offers the credit card.',
  ),
  render: () => <ComposedEntriesDialog category="lawtech" kind="expense" />,
}

export const ExpenseEdit: Story = {
  name: 'Despesa (edição)',
  parameters: describe(
    'The expense form filled from `values`. Choose it to change an expense that exists.',
  ),
  render: () => (
    <ComposedEntriesDialog category="lawtech" editing kind="expense" />
  ),
}

export const Transfer: Story = {
  name: 'Transferência',
  parameters: describe(
    'No description: the source account, the destination account, the date and the amount. The destination also offers the credit card, which pays its bill.',
  ),
  render: () => <ComposedEntriesDialog category="lawtech" kind="transfer" />,
}

export const TransferEdit: Story = {
  name: 'Transferência (edição)',
  parameters: describe(
    'The transfer form filled from `values`: both accounts, the date and the amount, under the edit title.',
  ),
  render: () => (
    <ComposedEntriesDialog category="lawtech" editing kind="transfer" />
  ),
}

export const CaseExpense: Story = {
  name: 'Despesa do caso',
  parameters: describe(
    'The description first, then the account, the category, the cost center, the reimbursable switch, the amount, the paid date and the receipts. Choose it to record an expense of one case or lawsuit.',
  ),
  render: () => <ComposedCaseExpensesDialog />,
}

export const CaseExpenseEdit: Story = {
  name: 'Despesa do caso (edição)',
  parameters: describe(
    'The case expense form filled from `values`, under the edit title and action.',
  ),
  render: () => <ComposedCaseExpensesDialog editing />,
}

export const Alvara: Story = {
  name: 'Alvará',
  parameters: describe(
    'The amount, the date, the account, the sucumbência and the number, then the division the consumer answers below them, with each line editable. Choose it to register the money a court releases.',
  ),
  render: () => <ComposedAlvarasDialog />,
}

export const ClientMoneyReceived: Story = {
  name: 'Valor de cliente recebido',
  parameters: describe(
    'The client, the amount, the received date, the account, the case and the owner. It reports `client_money_in`.',
  ),
  render: () => <ComposedClientMoneyDialog kind="received" />,
}

export const ClientMoneyTransfer: Story = {
  name: 'Repasse ao cliente',
  parameters: describe(
    'The same fields with the transfer date, which may be in the future. It reports `client_money_out`.',
  ),
  render: () => <ComposedClientMoneyDialog kind="transfer" />,
}

export const ClientMoneyReceivedEdit: Story = {
  name: 'Valor de cliente recebido (edição)',
  parameters: describe(
    'The received-money form filled from `values`, under the edit title.',
  ),
  render: () => <ComposedClientMoneyDialog editing kind="received" />,
}

export const ClientMoneyTransferEdit: Story = {
  name: 'Repasse ao cliente (edição)',
  parameters: describe(
    'The transfer-to-client form filled from `values`, under the edit title.',
  ),
  render: () => <ComposedClientMoneyDialog editing kind="transfer" />,
}
