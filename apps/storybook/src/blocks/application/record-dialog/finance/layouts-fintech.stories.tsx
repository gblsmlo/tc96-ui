import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ComposedPaymentsDialog,
  ComposedStatementAdjustmentsDialog,
} from './finance-record-dialog-layouts.tsx'

const meta = {
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Finance/Layouts/FinTech',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

const describe = (story: string) => ({ docs: { description: { story } } })

export const Payment: Story = {
  name: 'Pagamento',
  parameters: describe(
    'The description first, then the client as text, the method, the amount, the date and the status. The card ending shows only when the method is Cartão.',
  ),
  render: () => <ComposedPaymentsDialog category="fintech" />,
}

export const PaymentEdit: Story = {
  name: 'Pagamento (edição)',
  parameters: describe(
    'The payment form filled from `values`, under the edit title and action.',
  ),
  render: () => <ComposedPaymentsDialog category="fintech" editing />,
}

export const StatementAdjustment: Story = {
  name: 'Ajuste de extrato',
  parameters: describe(
    'The account, the date, the direction, the amount and the reason, then the optional entry and category. The direction gives the amount its sign: Saída is reported negative.',
  ),
  render: () => <ComposedStatementAdjustmentsDialog category="fintech" />,
}

export const StatementAdjustmentEdit: Story = {
  name: 'Ajuste de extrato (edição)',
  parameters: describe(
    'The adjustment form filled from a negative `amountCents`, which reads as Saída and an amount without sign.',
  ),
  render: () => (
    <ComposedStatementAdjustmentsDialog category="fintech" editing />
  ),
}
