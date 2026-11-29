import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupIndicators1 as RecordGroupIndicators1Block } from '@tc96/ui/blocks/application/record-group/indicators/record-group-indicators-1'
import { expect, within } from 'storybook/test'
import {
  type ShellControls,
  shellArgs,
  shellArgTypes,
  shellDecorators,
  shellProps,
} from '../../fixtures/shell.tsx'
import { signals, signalsLabels } from '../../fixtures/signals.ts'

function Signals(controls: Readonly<ShellControls>) {
  return (
    <RecordGroupIndicators1Block
      indicators={controls.empty ? [] : signals}
      labels={signalsLabels}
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
  component: Signals,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Indicators/RecordGroupIndicators1',
} satisfies Meta<typeof Signals>

export default meta

type Story = StoryObj<typeof meta>

export const RecordGroupIndicators1: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The status signals of a record, such as risk, SLA, client health, urgency and priority. Each row is a `RecordGroupRow` with the signal icon as its leading, and the value is a `RecordStatusBadge` colored through `recordGroupToneColor`, followed by the optional muted `hint`. A `neutral` tone gives the plain secondary badge. The group shows no count, and while it loads the labels stay and the values become skeletons.',
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('region', { name: /^Sinais/ })

    await expect(group).toHaveAccessibleName('Sinais')

    const rows = Array.from(
      group.querySelectorAll('[data-slot="record-group-row"]'),
    )
    await expect(
      rows.map(
        (row) =>
          row.querySelector('[data-slot="record-group-row-label"]')
            ?.textContent,
      ),
    ).toEqual(['Risco', 'SLA', 'Saúde', 'Urgência', 'Prioridade'])

    const badgeOf = (row: Element) => row.querySelector('[data-color]')
    await expect(badgeOf(rows[0])).toHaveTextContent('Alto')
    await expect(badgeOf(rows[0])).toHaveAttribute('data-color', 'custom')
    await expect(badgeOf(rows[4])).toHaveTextContent('Normal')
    await expect(badgeOf(rows[4])).toHaveAttribute('data-color', 'neutral')
    await expect(rows[1]).toHaveTextContent('vence em 2 dias')
  },
}
