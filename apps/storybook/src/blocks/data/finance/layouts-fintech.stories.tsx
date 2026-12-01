import type { Meta, StoryObj } from '@storybook/react-vite'
import { financeLayoutMeta } from './finance-layout-meta.tsx'
import type { ComposedFinance } from './finance-layouts.tsx'
import { fintechDataset } from './fixtures/fintech.ts'

const meta = {
  ...financeLayoutMeta,
  args: { ...financeLayoutMeta.args, dataset: fintechDataset },
  tags: ['!autodocs'],
  title: 'Blocks/Data/Finance/Layouts/FinTech',
} satisfies Meta<typeof ComposedFinance>

export default meta

type Story = StoryObj<typeof meta>

export const PaymentHistory: Story = {
  args: { context: 'payments' },
  name: 'Histórico de pagamentos',
}

export const BankStatement: Story = {
  args: { context: 'statement' },
  name: 'Extrato bancário',
}
