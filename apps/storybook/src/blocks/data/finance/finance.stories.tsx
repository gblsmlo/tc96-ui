import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Finance,
  type FinanceProps,
  financeSituations,
} from '@tc96/ui/blocks/data/finance'
import { expect, fn, screen, userEvent, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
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
    catalogs: { cases, clients, owners },
    categories,
    context: 'entries',
    counts: entryCountsOf(entries),
    onAction: fn(),
    onStateChange: fn(),
    pageCount: 3,
    pageSize: 10,
    records: entries.slice(0, 10),
    total: entries.length,
  },
  component: metaComponent<FinanceProps>(Finance),
  parameters: { layout: 'padded' },
  render: (args) => <Finance {...args} />,
  title: 'Blocks/Data/Finance',
} satisfies Meta<FinanceProps>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Finance',
}

export const Receivables: Story = {
  args: {
    context: 'receivables',
    records: lawtechDataset.receivables,
    total: lawtechDataset.receivables.length,
  },
  name: 'Cobrança',
}

export const ClientMoney: Story = {
  args: {
    context: 'clientMoney',
    records: lawtechDataset.clientBalances,
    total: lawtechDataset.clientBalances.length,
  },
  name: 'Valores de clientes',
}

export const PaymentHistory: Story = {
  args: {
    context: 'payments',
    records: fintechDataset.payments,
    total: fintechDataset.payments.length,
  },
  name: 'Histórico de pagamentos',
}

const statementArgs = {
  accounts: fintechDataset.accounts,
  catalogs: { periods: fintechDataset.periods },
  context: 'statement',
  defaultState: { filters: { account: 'itau' } },
  records: fintechDataset.statementLines,
  total: fintechDataset.statementLines.length,
} satisfies Story['args']

export const BankStatement: Story = {
  args: statementArgs,
  name: 'Extrato bancário',
}

const [firstEntry] = entries

export const Reloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: { defaultState: { selectedIds: [firstEntry.id] }, pending: true },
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

export const PayOffersNoCardForAnInflow: Story = {
  args: { defaultState: { selectedIds: [firstEntry.id] } },
  play: async ({ canvasElement }) => {
    const bar = await within(canvasElement).findByRole('toolbar', {
      name: 'Ações dos lançamentos selecionados',
    })
    await userEvent.click(within(bar).getByRole('button', { name: /Pagar/ }))
    const choices = within(await screen.findByRole('menu'))
    await expect(choices.getByText('Itaú PJ')).toBeVisible()
    await expect(choices.queryByText('Cartão corporativo')).toBeNull()
    await userEvent.keyboard('{Escape}')
  },
  tags: ['!dev', '!autodocs'],
}

const [openLine, openingLine] = [
  fintechDataset.statementLines.find((line) => line.entryId !== null),
  fintechDataset.statementLines.find((line) => line.entryId === null),
]

export const StatementOpensTheEntry: Story = {
  args: { ...statementArgs, onAction: fn() },
  play: async ({ args, canvasElement }) => {
    if (!openLine?.entryId || !openingLine) throw new Error('Fixture changed')
    const canvas = within(canvasElement)
    await expect(
      canvas.queryByRole('button', { name: `Abrir ${openingLine.title}` }),
    ).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', { name: `Abrir ${openLine.title}` }),
    )
    await expect(args.onAction).toHaveBeenCalledWith({
      id: openLine.entryId,
      type: 'open',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const GroupsRowsInStatusOrder: Story = {
  args: { defaultState: { groupBy: 'stage' } },
  play: async ({ canvasElement }) => {
    const rank = ({ situation }: (typeof entries)[number]) =>
      financeSituations.indexOf(situation)
    const expected = entries
      .slice(0, 10)
      .sort((a, b) => rank(a) - rank(b))
      .map(({ title }) => `Abrir ${title}`)
    const opens = await within(canvasElement).findAllByRole('button', {
      name: /^Abrir /,
    })
    await expect(opens).toHaveLength(expected.length)
    for (const [index, button] of opens.entries()) {
      await expect(button).toHaveAccessibleName(expected[index])
    }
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
