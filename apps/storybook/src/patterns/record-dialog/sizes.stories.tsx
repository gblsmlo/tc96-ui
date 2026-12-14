import type { Meta, StoryObj } from '@storybook/react-vite'
import { recordDialogDefaultArgs } from './record-dialog-controls.ts'
import { PlaygroundRecordDialog } from './record-dialog-playground.tsx'

const meta = {
  parameters: { controls: { disable: true } },
  tags: ['!autodocs'],
  title: 'Patterns/RecordDialog/Sizes',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const Small: Story = {
  render: () => (
    <PlaygroundRecordDialog {...recordDialogDefaultArgs} size="small" />
  ),
}

export const Default: Story = {
  render: () => <PlaygroundRecordDialog {...recordDialogDefaultArgs} />,
}

export const Large: Story = {
  render: () => (
    <PlaygroundRecordDialog {...recordDialogDefaultArgs} size="large" />
  ),
}
