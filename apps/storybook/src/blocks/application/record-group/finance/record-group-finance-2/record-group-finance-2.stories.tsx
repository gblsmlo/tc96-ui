import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupFinance2 as RecordGroupFinance2Block } from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-2'
import { expect, fn, screen, userEvent, within } from 'storybook/test'
import {
  compareFinanceEntries,
  financeEntries,
  financeEntryFilters,
  financeEntryLabels,
  financeEntrySortOptions,
  financeEntryStatusOf,
  financeEntryTotals,
} from '../../fixtures/finance-entries.tsx'
import {
  type ShellControls,
  shellArgs,
  shellArgTypes,
  shellDecorators,
  shellProps,
  useStoryFilter,
} from '../../fixtures/shell.tsx'

interface FinanceEntriesControls extends ShellControls {
  onEntryAction: (entryId: string, actionId: string) => void
  onOpen: (entryId: string) => void
}

function FinanceEntries({
  onEntryAction,
  onOpen,
  ...controls
}: Readonly<FinanceEntriesControls>) {
  const { filter, rows } = useStoryFilter({
    compare: compareFinanceEntries,
    fieldOf: financeEntryStatusOf,
    filters: financeEntryFilters,
    rows: controls.empty || controls.loading ? [] : financeEntries,
    sortOptions: financeEntrySortOptions,
  })

  return (
    <RecordGroupFinance2Block
      entries={rows}
      labels={financeEntryLabels}
      onEntryAction={onEntryAction}
      onOpen={onOpen}
      totals={financeEntryTotals}
      {...shellProps(controls, filter)}
    />
  )
}

const meta = {
  args: { ...shellArgs, onEntryAction: fn(), onOpen: fn() },
  argTypes: {
    ...shellArgTypes,
    onEntryAction: { table: { disable: true } },
    onOpen: { table: { disable: true } },
  },
  component: FinanceEntries,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Finance/RecordGroupFinance2',
} satisfies Meta<typeof FinanceEntries>

export default meta

type Story = StoryObj<typeof meta>

export const RecordGroupFinance2: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The financial entries of a record: installments, expenses and charges. Each row leads with a 24px `IconFrame` whose arrow marks income or expense and whose color follows the status tone, a title button that calls `onOpen(id)` followed by the muted due date, then the prepared amount, a `RecordStatusBadge` and the three-dots menu with the entry `actions`, reported as `onEntryAction(entryId, actionId)`. The trailing slot holds only the amount, the badge and the menu so nothing truncates in the half row the pattern allows; the date stays beside the title and the description truncates before it. The optional `totals` render in the group footer as `RecordGroupRow` rows with the value in the tone color. The block filters and sorts nothing: the story keeps the filter state and passes the visible entries.',
      },
    },
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('region', { name: /^Lançamentos/ })

    await expect(group).toHaveAccessibleName('Lançamentos 4')

    const actions = Array.from(
      group.querySelectorAll(
        '[data-slot="record-group-actions"] > [data-slot]',
      ),
    )
    await expect(
      actions.slice(0, 2).map((action) => action.getAttribute('data-slot')),
    ).toEqual(['record-group-view-all', 'record-group-filter-trigger'])
    await expect(actions).toHaveLength(3)
    await expect(actions[2]).toHaveAttribute('aria-label', 'Novo lançamento')

    await expect(
      Array.from(
        group.querySelectorAll('[data-slot="record-group-footer"] dt'),
        (label) => label.textContent,
      ),
    ).toEqual(['Total recebido', 'Total em aberto', 'Total vencido'])

    await userEvent.click(
      canvas.getByRole('button', { name: 'Honorários, parcela 2' }),
    )
    await expect(args.onOpen).toHaveBeenCalledWith('fee-2')

    await userEvent.click(
      canvas.getByRole('button', { name: 'Ações de Honorários, parcela 2' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Marcar como pago' }),
    )
    await expect(args.onEntryAction).toHaveBeenCalledWith('fee-2', 'mark-paid')
  },
}
