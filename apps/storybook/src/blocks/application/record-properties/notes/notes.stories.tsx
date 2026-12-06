import type { Meta, StoryObj } from '@storybook/react-vite'
import { NotesRecordProperties } from '@tc96/ui/blocks/application/record-properties/notes'
import { fn } from 'storybook/test'
import { notesRecordProperties } from '../fixtures/domains.ts'

const meta = {
  args: { ...notesRecordProperties, onValueChange: fn() },
  component: NotesRecordProperties,
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Properties/Notes',
} satisfies Meta<typeof NotesRecordProperties>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Notes',
}

export const WithoutLabelIcons: Story = {
  args: { labelIcons: false },
  name: 'Without label icons',
}
