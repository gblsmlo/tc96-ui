import type { Meta, StoryObj } from '@storybook/react-vite'
import { Approval1 as Approval1Block } from '@tc96/blocks/application/approval/approval-1'
import { fn } from 'storybook/test'
import { approval1PtBr } from '../../../vocabulary/pt-br/blocks/application/approval/approval-1.ts'
import { approvalSteps, currentStepId } from './fixtures/approval-1.ts'

const meta = {
  component: Approval1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Approval',
} satisfies Meta<typeof Approval1Block>

export default meta

export const Approval1: StoryObj<typeof Approval1Block> = {
  args: {
    ...approval1PtBr,
    currentStepId,
    onApprove: fn(),
    onReject: fn(),
    onRetry: fn(),
    steps: approvalSteps,
  },
  name: 'Approval1',
}
