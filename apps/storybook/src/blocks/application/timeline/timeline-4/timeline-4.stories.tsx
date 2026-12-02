import type { Meta, StoryObj } from '@storybook/react-vite'
import { Timeline4 } from '@tc96/ui/blocks/application/timeline/timeline-4'
import { fn } from 'storybook/test'
import { activityEntries } from '../fixtures/timeline-4.ts'

const meta = {
  args: {
    entries: activityEntries,
    onOpenChange: fn(),
    onRetry: fn(),
    open: true,
  },
  component: Timeline4,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Timeline/Timeline4',
} satisfies Meta<typeof Timeline4>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Timeline4' }
