import type { StoryObj } from '@storybook/react-vite'
import { RecordDialog } from '@tc96/patterns'
import {
  type RecordDialogDefaultControls,
  type RecordDialogStoryMeta,
  recordDialogDefaultArgs,
  recordDialogDefaultArgTypes,
} from './record-dialog-controls.ts'
import { PlaygroundRecordDialog } from './record-dialog-playground.tsx'

const meta = {
  args: recordDialogDefaultArgs,
  argTypes: recordDialogDefaultArgTypes,
  component: RecordDialog,
  render: (args: RecordDialogDefaultControls) => (
    <PlaygroundRecordDialog {...args} />
  ),
  tags: ['!autodocs'],
  title: 'Patterns/RecordDialog/Default',
} satisfies RecordDialogStoryMeta<RecordDialogDefaultControls>

export default meta

type Story = StoryObj<RecordDialogDefaultControls>

export const Default: Story = {}
