import type { Meta, StoryObj } from '@storybook/react-vite'
import { financeLayoutMeta } from './finance-layout-meta.tsx'
import type { ComposedFinance } from './finance-layouts.tsx'
import { erpDataset } from './fixtures/erp.ts'

const meta = {
  ...financeLayoutMeta,
  args: { ...financeLayoutMeta.args, dataset: erpDataset },
  tags: ['!autodocs'],
  title: 'Blocks/Data/Finance/Layouts/ERP',
} satisfies Meta<typeof ComposedFinance>

export default meta

type Story = StoryObj<typeof meta>

export const Entries: Story = {
  args: { context: 'entries' },
  name: 'Lançamentos',
}

export const Payments: Story = {
  args: { context: 'entries', initialView: 'payable' },
  name: 'Pagamentos',
}

export const BankStatement: Story = {
  args: { context: 'statement' },
  name: 'Extrato bancário',
}
