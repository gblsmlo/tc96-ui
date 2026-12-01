import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  type StatsFinanceControls,
  statsFinanceControlArgs,
  statsFinanceControlArgTypes,
} from './stats-finance-controls.ts'
import { ComposedStatsFinance } from './stats-finance-layouts.tsx'

const meta = {
  args: statsFinanceControlArgs,
  argTypes: statsFinanceControlArgTypes,
  parameters: { layout: 'padded' },
  render: (args) => <ComposedStatsFinance {...args} />,
  tags: ['!autodocs'],
  title: 'Blocks/Application/Stats/Finance/Playground',
} satisfies Meta<StatsFinanceControls>

export default meta

type Story = StoryObj<StatsFinanceControls>

export const Playground: Story = {}
