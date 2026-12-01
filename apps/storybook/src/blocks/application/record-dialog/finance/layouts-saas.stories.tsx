import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ComposedEntriesDialog,
  ComposedPaymentsDialog,
  ComposedStatementAdjustmentsDialog,
} from './finance-record-dialog-layouts.tsx'

const meta = {
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Finance/Layouts/SaaS',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

const describe = (story: string) => ({ docs: { description: { story } } })

export const Income: Story = {
  name: 'Receita',
  parameters: describe(
    'A subscription charge or an invoice: the description, the amount, the due date, the client, the category, the account, the owner and the installments. It has no contract, so it is always `other_income`.',
  ),
  render: () => <ComposedEntriesDialog category="saas" kind="income" />,
}

export const IncomeEdit: Story = {
  name: 'Receita (edição)',
  parameters: describe(
    'The income form filled from `values`, under the edit title and action.',
  ),
  render: () => <ComposedEntriesDialog category="saas" editing kind="income" />,
}

export const Expense: Story = {
  name: 'Despesa',
  parameters: describe(
    'Hosting, payroll or marketing: the same fields without the client. The account list also offers the credit card.',
  ),
  render: () => <ComposedEntriesDialog category="saas" kind="expense" />,
}

export const ExpenseEdit: Story = {
  name: 'Despesa (edição)',
  parameters: describe(
    'The expense form filled from `values`, here on the credit card.',
  ),
  render: () => (
    <ComposedEntriesDialog category="saas" editing kind="expense" />
  ),
}

export const Transfer: Story = {
  name: 'Transferência',
  parameters: describe(
    'The source account, the destination account, the date and the amount. The destination also offers the credit card.',
  ),
  render: () => <ComposedEntriesDialog category="saas" kind="transfer" />,
}

export const Payment: Story = {
  name: 'Pagamento',
  parameters: describe(
    'The client picked from the workspace list, the method, the amount, the date and the status.',
  ),
  render: () => <ComposedPaymentsDialog category="saas" />,
}

export const PaymentEdit: Story = {
  name: 'Pagamento (edição)',
  parameters: describe(
    'The payment form filled from `values`: the client label finds its option.',
  ),
  render: () => <ComposedPaymentsDialog category="saas" editing />,
}

export const StatementAdjustment: Story = {
  name: 'Ajuste de extrato',
  parameters: describe(
    'The account, the date, the direction, the amount and the reason, then the optional entry and category.',
  ),
  render: () => <ComposedStatementAdjustmentsDialog category="saas" />,
}

export const StatementAdjustmentEdit: Story = {
  name: 'Ajuste de extrato (edição)',
  parameters: describe(
    'The adjustment form filled from a negative `amountCents`, which reads as Saída.',
  ),
  render: () => <ComposedStatementAdjustmentsDialog category="saas" editing />,
}
