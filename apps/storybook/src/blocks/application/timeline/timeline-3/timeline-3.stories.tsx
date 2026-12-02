import type { Meta, StoryObj } from '@storybook/react-vite'
import { Timeline3 } from '@tc96/ui/blocks/application/timeline/timeline-3'
import { fn } from 'storybook/test'
import { approvalSteps, currentStepId } from '../fixtures/timeline-3.ts'

const meta = {
  args: {
    currentStepId,
    onApprove: fn(),
    onReject: fn(),
    onRetry: fn(),
    steps: approvalSteps,
  },
  component: Timeline3,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Timeline/Timeline3',
} satisfies Meta<typeof Timeline3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Timeline3' }
