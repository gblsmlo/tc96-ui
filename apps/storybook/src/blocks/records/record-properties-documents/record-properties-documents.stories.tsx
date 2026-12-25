import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPropertiesDocuments1 as RecordPropertiesDocuments1Block } from '@tc96/blocks/records/record-properties-documents/record-properties-documents-1/record-properties-documents-1'
import { fn } from 'storybook/test'
import { recordPropertiesDocuments1 } from '../fixtures/record-properties-domains.ts'
import { recordPropertiesDocuments1PtBr } from '../../../vocabulary/pt-br/blocks/records/record-properties-documents/record-properties-documents-1.ts'

const meta = {
  args: {
    ...recordPropertiesDocuments1PtBr,
    ...recordPropertiesDocuments1,
    locale: 'pt-BR',
    onValueChange: fn(),
  },
  component: RecordPropertiesDocuments1Block,
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Blocks/Records/Documents',
} satisfies Meta<typeof RecordPropertiesDocuments1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordPropertiesDocuments1: Story = {
  name: 'RecordPropertiesDocuments1',
}

export const WithoutLabelIcons: Story = {
  args: { labelIcons: false },
  name: 'Without label icons',
  tags: ['!dev'],
}
