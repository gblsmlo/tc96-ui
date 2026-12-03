import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupFinance5 } from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-5'
import { fn } from 'storybook/test'
import {
  alvaraFilters,
  alvaraLabels,
  alvaraSortOptions,
  alvaras,
} from '../../fixtures/alvaras.ts'
import { expectAmountsShareOneEdge } from '../../fixtures/amount-columns.ts'
import { shellDecorators, shellFilter } from '../../fixtures/shell.tsx'

const meta = {
  args: {
    alvaras,
    filter: shellFilter(alvaraFilters, alvaraSortOptions),
    labels: alvaraLabels,
    onAdd: fn(),
    onAlvaraAction: fn(),
    onOpen: fn(),
    onViewAll: fn(),
  },
  component: RecordGroupFinance5,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Group/Finance/RecordGroupFinance5',
} satisfies Meta<typeof RecordGroupFinance5>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordGroupFinance5',
}

export const AmountsShareOneEdge: Story = {
  play: async ({ canvasElement }) => {
    await expectAmountsShareOneEdge(canvasElement)
  },
  tags: ['!dev', '!autodocs'],
}
