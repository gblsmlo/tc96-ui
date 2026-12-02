import type { Meta, StoryObj } from '@storybook/react-vite'
import { Projects1 } from '@tc96/ui/blocks/data/projects/projects-1'
import { fn } from 'storybook/test'
import { initialExpanded, tasks } from '../fixtures/projects-1.ts'

const meta = {
  args: { expanded: initialExpanded, onRetry: fn(), tasks },
  component: Projects1,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Projects/Projects1',
} satisfies Meta<typeof Projects1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Projects1',
}
