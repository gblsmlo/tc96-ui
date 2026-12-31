import type { Meta, StoryObj } from '@storybook/react-vite'
import { Approval1 as Approval1Block } from '@tc96/blocks/application/approval/approval-1'
import { fn } from 'storybook/test'
import { approvalSteps, currentStepId } from './fixtures/approval-1.ts'
import { approval1Labels } from '@tc96/locales/pt-BR/blocks/application/approval'

const meta = {
  component: Approval1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Approval',
} satisfies Meta<typeof Approval1Block>

export default meta

export const Approval1: StoryObj<typeof Approval1Block> = {
  args: {
    labels: approval1Labels,
    currentStepId,
    onApprove: fn(),
    onReject: fn(),
    onRetry: fn(),
    steps: approvalSteps,
  },
  name: 'Approval1',
}
