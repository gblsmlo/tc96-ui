import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPropertiesNotes1 } from '@tc96/blocks/records/record-properties-notes/record-properties-notes-1/record-properties-notes-1'
import { fn } from 'storybook/test'
import { recordPropertiesNotes1 } from '../fixtures/record-properties-domains.ts'
import { recordPropertiesNotes1PtBr } from '../../../vocabulary/pt-br/blocks/records/record-properties-notes/record-properties-notes-1.ts'

const meta = {
  args: {
    ...recordPropertiesNotes1PtBr,
    ...recordPropertiesNotes1,
    locale: 'pt-BR',
    onValueChange: fn(),
  },
  component: RecordPropertiesNotes1,
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Blocks/Records/Record Properties Notes',
} satisfies Meta<typeof RecordPropertiesNotes1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordPropertiesNotes1',
}

export const WithoutLabelIcons: Story = {
  args: { labelIcons: false },
  name: 'Without label icons',
  tags: ['!dev'],
}
