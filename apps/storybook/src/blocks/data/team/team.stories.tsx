import type { Meta, StoryObj } from '@storybook/react-vite'
import { Team } from '@tc96/ui/blocks/data/team'
import { fn } from 'storybook/test'
import { members, pageSizeOptions } from './fixtures/team.ts'

const meta = {
  args: {
    members,
    onRetry: fn(),
    pageSize: 8,
    pageSizeOptions,
  },
  component: Team,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Team',
} satisfies Meta<typeof Team>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Team',
}
