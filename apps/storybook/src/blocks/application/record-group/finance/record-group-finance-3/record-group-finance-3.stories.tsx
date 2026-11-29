import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupFinance3 as RecordGroupFinance3Block } from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-3'
import { expect, within } from 'storybook/test'
import {
  financeTotals,
  financeTotalsLabels,
} from '../../fixtures/finance-totals.ts'
import {
  type ShellControls,
  shellArgs,
  shellArgTypes,
  shellDecorators,
  shellProps,
} from '../../fixtures/shell.tsx'

function FinanceTotals(controls: Readonly<ShellControls>) {
  return (
    <RecordGroupFinance3Block
      labels={financeTotalsLabels}
      rows={controls.empty ? [] : financeTotals}
      {...shellProps(controls, undefined)}
    />
  )
}

const meta = {
  args: { ...shellArgs, add: false, filter: false, viewAll: false },
  argTypes: {
    ...shellArgTypes,
    filter: { table: { disable: true } },
  },
  component: FinanceTotals,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Finance/RecordGroupFinance3',
} satisfies Meta<typeof FinanceTotals>

export default meta

type Story = StoryObj<typeof meta>

export const RecordGroupFinance3: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'A summary of fees and amounts: each row is a label at the start and a prepared money string at the end, in tabular numbers. The tone rule is one for every row: a row with a `tone` colors its value text through `recordGroupToneColor`, and a row without one keeps the ink color; no badge is used, so the group reads as a column of figures. The optional `hint` sits muted before the value. The group shows no count, and while it loads the labels stay and the values become skeletons.',
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('region', { name: /^Honorários/ })

    await expect(group).toHaveAccessibleName('Honorários')

    const rows = Array.from(
      group.querySelectorAll('[data-slot="record-group-row"]'),
    )
    await expect(
      rows.map(
        (row) =>
          row.querySelector('[data-slot="record-group-row-label"]')
            ?.textContent,
      ),
    ).toEqual([
      'Recebido',
      'Em aberto',
      'Vencido',
      'A faturar',
      'Êxito previsto',
    ])

    const cellOf = (row: Element) =>
      row.querySelector<HTMLElement>(
        '[data-slot="record-group-row-value"] span span:last-child',
      )
    await expect(cellOf(rows[0])?.style.color).toBe('var(--success-foreground)')
    await expect(cellOf(rows[1])?.style.color).toBe('')
    await expect(cellOf(rows[2])?.style.color).toBe(
      'var(--destructive-foreground)',
    )
    await expect(cellOf(rows[2])).toHaveTextContent('R$ 1.200,00')
    await expect(rows[4]).toHaveTextContent('20% sobre o ganho')
  },
}
