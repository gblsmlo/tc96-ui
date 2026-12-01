import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  type FinanceControls,
  financeControlArgs,
  financeControlArgTypes,
} from './finance-controls.ts'
import { ComposedFinance } from './finance-layouts.tsx'

const meta = {
  args: financeControlArgs,
  argTypes: financeControlArgTypes,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  render: (args) => <ComposedFinance {...args} />,
  tags: ['!autodocs'],
  title: 'Blocks/Data/Finance/Playground',
} satisfies Meta<FinanceControls>

export default meta

type Story = StoryObj<FinanceControls>

export const Playground: Story = {}
