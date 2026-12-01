import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatsFinance } from '@tc96/ui/blocks/application/stats/finance'
import {
  erpSummary,
  fintechAggregate,
  lawtechSummary,
} from './stats-finance-data.ts'

const meta = {
  component: StatsFinance,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Stats/Finance/Usages',
} satisfies Meta<typeof StatsFinance>

export default meta

type Story = StoryObj<typeof meta>

export const ErpBankStatement: Story = {
  args: { summary: erpSummary },
  name: 'ERP · Extrato do Itaú PJ',
}

export const FintechAllAccounts: Story = {
  args: { summary: fintechAggregate },
  name: 'FinTech · Todas as contas',
}

export const LawtechBankStatement: Story = {
  args: { summary: lawtechSummary },
  name: 'LawTech · Extrato do Itaú PJ',
}
