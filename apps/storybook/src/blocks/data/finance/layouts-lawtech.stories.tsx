import type { Meta, StoryObj } from '@storybook/react-vite'
import { financeLayoutMeta } from './finance-layout-meta.tsx'
import type { ComposedFinance } from './finance-layouts.tsx'
import { lawtechDataset } from './fixtures/lawtech.ts'

const meta = {
  ...financeLayoutMeta,
  args: { ...financeLayoutMeta.args, dataset: lawtechDataset },
  tags: ['!autodocs'],
  title: 'Blocks/Data/Finance/Layouts/LawTech',
} satisfies Meta<typeof ComposedFinance>

export default meta

type Story = StoryObj<typeof meta>

export const Entries: Story = {
  args: { context: 'entries' },
  name: 'Lançamentos',
}

export const Receivables: Story = {
  args: { context: 'receivables' },
  name: 'Cobrança',
}

export const ClientMoney: Story = {
  args: { context: 'clientMoney' },
  name: 'Valores de clientes',
}
