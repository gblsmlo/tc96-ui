import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupFinance4 as RecordGroupFinance4Block } from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-4'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import {
  caseExpenseFilters,
  caseExpenseLabels,
  caseExpenseReimbursementOf,
  caseExpenseSortOptions,
  caseExpenses,
  caseExpenseTotals,
  compareCaseExpenses,
} from '../../fixtures/case-expenses.ts'
import {
  type ShellControls,
  shellArgs,
  shellArgTypes,
  shellDecorators,
  shellErrorMessage,
  shellProps,
  useStoryFilter,
} from '../../fixtures/shell.tsx'
import { expectActionsInOrder } from '../finance-plays.ts'

interface CaseExpensesControls extends ShellControls {
  canRecord: boolean
  totals: boolean
  onExpenseAction: (expenseId: string, actionId: string) => void
  onOpen: (expenseId: string) => void
}

function CaseExpenses({
  canRecord,
  onExpenseAction,
  onOpen,
  ...controls
}: Readonly<CaseExpensesControls>) {
  const { filter, rows } = useStoryFilter({
    compare: compareCaseExpenses,
    fieldOf: caseExpenseReimbursementOf,
    filters: caseExpenseFilters,
    rows: controls.empty || controls.loading ? [] : caseExpenses,
    sortOptions: caseExpenseSortOptions,
  })

  return (
    <RecordGroupFinance4Block
      expenses={
        canRecord
          ? rows
          : rows.map(({ actions: _actions, ...expense }) => expense)
      }
      labels={caseExpenseLabels}
      onExpenseAction={onExpenseAction}
      onOpen={onOpen}
      totals={
        controls.empty || controls.loading || !controls.totals
          ? undefined
          : caseExpenseTotals
      }
      {...shellProps({ ...controls, add: controls.add && canRecord }, filter)}
    />
  )
}

const meta = {
  args: {
    ...shellArgs,
    canRecord: true,
    onExpenseAction: fn(),
    onOpen: fn(),
    totals: true,
  },
  argTypes: {
    ...shellArgTypes,
    canRecord: {
      control: 'boolean',
      description:
        'Passes `onAdd` and the row `actions`; off, the member cannot record.',
    },
    totals: { control: 'boolean', description: 'Passes `totals`.' },
    onExpenseAction: { table: { disable: true } },
    onOpen: { table: { disable: true } },
  },
  component: CaseExpenses,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Finance/RecordGroupFinance4',
} satisfies Meta<typeof CaseExpenses>

export default meta

type Story = StoryObj<typeof meta>

const itemOf = (group: HTMLElement, description: string) => {
  const button = within(group).getByRole('button', { name: description })
  const item = button.closest<HTMLElement>('[data-slot="record-group-item"]')
  if (!item) throw new Error(`No row for ${description}`)
  return item
}

const trailingOf = (item: HTMLElement) => {
  const trailing = item.querySelector<HTMLElement>(
    '[data-slot="record-group-item-trailing"]',
  )
  if (!trailing) throw new Error('No trailing slot')
  return trailing
}

const menuItemsOf = async (group: HTMLElement, description: string) => {
  await userEvent.click(
    within(group).getByRole('button', { name: `Ações de ${description}` }),
  )
  return (await screen.findAllByRole('menuitem')).map(
    (item) => item.textContent,
  )
}

export const RecordGroupFinance4: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The expenses of a case: each row leads with a 24px `IconFrame` with a receipt, a title button that calls `onOpen(id)` followed by the muted date and the receipts count, then the prepared amount, a `RecordStatusBadge` only when the expense has a `reimbursement`, and the three-dots menu with the expense `actions`, reported as `onExpenseAction(expenseId, actionId)`. The trailing slot holds only the amount, the badge and the menu so nothing truncates in the half row the pattern allows. The optional `totals` render in the group footer as `RecordGroupRow` rows. The consumer omits `onAdd` and `actions` when the member cannot record. The block filters and sorts nothing: the story keeps the filter state and passes the visible expenses.',
      },
    },
  },
  play: async ({ args, canvasElement }) => {
    const group = await within(canvasElement).findByRole('region', {
      name: /^Despesas do caso/,
    })

    await expect(group).toHaveAccessibleName('Despesas do caso 3')

    await expectActionsInOrder(group, [
      'Ver tudo',
      /^Filtrar/,
      'Adicionar despesa',
    ])

    const filingFee = itemOf(group, 'Custas de distribuição')
    const notary = itemOf(group, 'Autenticação em cartório')
    const travel = itemOf(group, 'Deslocamento para audiência')

    await expect(
      filingFee.querySelector('[data-slot="record-group-item-title"]')
        ?.textContent,
    ).toBe('Custas de distribuição12 nov2 comprovantes')
    await expect(
      notary.querySelector('[data-slot="record-group-item-title"]')
        ?.textContent,
    ).toBe('Autenticação em cartório18 nov1 comprovante')
    await expect(
      travel.querySelector('[data-slot="record-group-item-title"]')
        ?.textContent,
    ).toBe('Deslocamento para audiência25 nov')
    await expect(filingFee.querySelector('time')).toHaveAttribute(
      'datetime',
      '2026-11-12',
    )

    await expect(trailingOf(filingFee)).toHaveTextContent(
      'R$ 412,50Reembolsado',
    )
    await expect(trailingOf(notary)).toHaveTextContent('R$ 86,40Reembolsável')
    await expect(trailingOf(travel)).toHaveTextContent('R$ 230,00')
    await expect(within(travel).queryByText('Reembolsável')).toBeNull()
    await expect(within(travel).queryByText('Reembolsado')).toBeNull()

    for (const item of [filingFee, notary, travel]) {
      const trailing = trailingOf(item)
      const width = trailing.getBoundingClientRect().width
      await expect(width).toBeGreaterThan(0)
      await expect(width).toBeLessThanOrEqual(210)
      await expect(trailing.contains(item.querySelector('time'))).toBe(false)
    }

    await expect(
      within(group)
        .getAllByRole('term')
        .map((label) => label.textContent),
    ).toEqual(['Reembolsado', 'A reembolsar', 'Total'])
    await expect(
      within(group)
        .getAllByRole('definition')
        .map((value) => value.textContent),
    ).toEqual(['R$ 412,50', 'R$ 86,40', 'R$ 728,90'])

    await userEvent.click(
      within(group).getByRole('button', { name: 'Autenticação em cartório' }),
    )
    await expect(args.onOpen).toHaveBeenCalledWith('notary')

    await expect(await menuItemsOf(group, 'Custas de distribuição')).toEqual([
      'Adicionar comprovante',
      'Estornar',
    ])
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Estornar' }),
    )
    await expect(args.onExpenseAction).toHaveBeenCalledWith(
      'filing-fee',
      'reverse',
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())

    await expect(
      await menuItemsOf(group, 'Deslocamento para audiência'),
    ).toEqual(['Adicionar comprovante'])
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Adicionar comprovante' }),
    )
    await expect(args.onExpenseAction).toHaveBeenLastCalledWith(
      'travel',
      'attach-receipt',
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())

    await userEvent.click(
      within(group).getByRole('button', { name: 'Adicionar despesa' }),
    )
    await expect(args.onAdd).toHaveBeenCalledTimes(1)

    await userEvent.click(
      within(group).getByRole('button', { name: 'Ver tudo' }),
    )
    await expect(args.onViewAll).toHaveBeenCalledTimes(1)
  },
}

export const LoadingState: Story = {
  args: { loading: true },
  play: async ({ canvasElement }) => {
    const group = await within(canvasElement).findByRole('region', {
      name: 'Despesas do caso',
    })

    await expect(group).toHaveAttribute('aria-busy', 'true')
    await expect(
      within(group).getByRole('status', { name: 'Carregando despesas' }),
    ).toHaveAttribute('aria-busy', 'true')
    await expect(
      group.querySelectorAll('[data-slot="record-group-loading-row"]'),
    ).not.toHaveLength(0)
    await expect(
      within(group).queryByRole('button', { name: 'Custas de distribuição' }),
    ).toBeNull()
  },
}

export const EmptyState: Story = {
  args: { empty: true },
  play: async ({ canvasElement }) => {
    const group = await within(canvasElement).findByRole('region', {
      name: /^Despesas do caso/,
    })

    await expect(group).toHaveAttribute('data-empty', 'true')
    await expect(group).toHaveAccessibleName('Despesas do caso 0')
    await userEvent.click(
      within(group).getByRole('button', { name: /^Despesas do caso/ }),
    )
    await expect(
      within(group).getByText('Nenhuma despesa do caso ainda'),
    ).toBeVisible()
    await expect(
      within(group).queryByRole('button', { name: 'Custas de distribuição' }),
    ).toBeNull()
    await expect(within(group).queryAllByRole('term')).toHaveLength(0)
  },
}

export const ErrorState: Story = {
  args: { error: true },
  play: async ({ canvasElement }) => {
    const group = await within(canvasElement).findByRole('region', {
      name: /^Despesas do caso/,
    })

    await expect(within(group).getByRole('alert')).toHaveTextContent(
      shellErrorMessage,
    )
  },
}

export const ReadOnlyState: Story = {
  args: { canRecord: false },
  play: async ({ canvasElement }) => {
    const group = await within(canvasElement).findByRole('region', {
      name: /^Despesas do caso/,
    })

    await expect(
      within(group).getByRole('button', { name: 'Custas de distribuição' }),
    ).toBeVisible()
    await expect(
      within(group).queryByRole('button', { name: 'Adicionar despesa' }),
    ).toBeNull()
    await expect(
      within(group).queryAllByRole('button', { name: /^Ações de/ }),
    ).toHaveLength(0)
  },
}

export const WithoutTotalsState: Story = {
  args: { totals: false },
  play: async ({ canvasElement }) => {
    const group = await within(canvasElement).findByRole('region', {
      name: /^Despesas do caso/,
    })

    await expect(
      within(group).getByRole('button', { name: 'Custas de distribuição' }),
    ).toBeVisible()
    await expect(within(group).queryAllByRole('term')).toHaveLength(0)
    await expect(within(group).queryByText('Total')).toBeNull()
  },
}
