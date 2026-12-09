import type { Meta, StoryObj } from '@storybook/react-vite'
import { Finance } from '@tc96/ui/blocks/data/finance'
import { fn } from 'storybook/test'
import { mountsOnce } from '../../../test-utils/mounts-once.tsx'
import {
  expectBulkActionsDisabled,
  expectRecordsStayWhileReloading,
  reloadingA11y,
} from '../../../test-utils/reloading.ts'
import { entryCountsOf } from './fixtures/dataset.ts'
import { fintechDataset } from './fixtures/fintech.ts'
import { lawtechDataset } from './fixtures/lawtech.ts'

const { accounts, cases, categories, clients, entries, owners } = lawtechDataset

const meta = {
  args: {
    accounts,
    cases,
    categories,
    clients,
    context: 'entries',
    counts: entryCountsOf(entries),
    onAccountChange: fn(),
    onAmountChange: fn(),
    onBulkDelete: fn(),
    onBulkOwnerChange: fn(),
    onBulkSettle: fn(),
    onCategoryChange: fn(),
    onCreate: fn(),
    onDueChange: fn(),
    onExport: fn(),
    onExportSelected: fn(),
    onOpen: fn(),
    onOwnerChange: fn(),
    onPageChange: fn(),
    onSelectedIdsChange: fn(),
    onSortChange: fn(),
    onStageChange: fn(),
    onViewChange: fn(),
    owners,
    page: 1,
    pageCount: 3,
    pageSize: 10,
    records: entries.slice(0, 10),
    total: entries.length,
  },
  component: Finance,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Finance',
} satisfies Meta<typeof Finance>

export default meta

type Story = StoryObj<typeof meta>
type ContextStory = StoryObj<typeof Finance>

export const Default: Story = {
  name: 'Finance',
}

export const Receivables: ContextStory = {
  args: {
    context: 'receivables',
    onContact: fn(),
    onCreate: fn(),
    onIssueCharge: fn(),
    onMarkCollected: fn(),
    onReissueCharge: fn(),
    records: lawtechDataset.receivables,
    total: lawtechDataset.receivables.length,
  },
  name: 'Cobrança',
}

export const ClientMoney: ContextStory = {
  args: {
    context: 'clientMoney',
    records: lawtechDataset.clientBalances,
    total: lawtechDataset.clientBalances.length,
  },
  name: 'Valores de clientes',
}

export const PaymentHistory: ContextStory = {
  args: {
    context: 'payments',
    onBulkFlag: fn(),
    onBulkRefund: fn(),
    onMethodFilterChange: fn(),
    records: fintechDataset.payments,
    total: fintechDataset.payments.length,
  },
  name: 'Histórico de pagamentos',
}

export const BankStatement: ContextStory = {
  args: {
    accountFilter: 'itau',
    accounts: fintechDataset.accounts,
    context: 'statement',
    onAccountFilterChange: fn(),
    onPeriodChange: fn(),
    period: null,
    periods: fintechDataset.periods,
    records: fintechDataset.statementLines,
    total: fintechDataset.statementLines.length,
  },
  name: 'Extrato bancário',
}

const [firstEntry] = entries

export const Reloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: { pending: true, selectedIds: [firstEntry.id] },
  play: async ({ canvasElement }) => {
    await expectRecordsStayWhileReloading(
      canvasElement,
      firstEntry.title,
      'Carregando lançamentos',
    )
    await expectBulkActionsDisabled(
      canvasElement,
      'Ações dos lançamentos selecionados',
      'Limpar seleção',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const MountsOnceInTheTable: Story = {
  args: {},
  ...mountsOnce(
    { pending: true, records: [], total: 0 },
    {
      footer: true,
      mode: 'table',
      recordText: firstEntry.title,
    },
  ),
}
