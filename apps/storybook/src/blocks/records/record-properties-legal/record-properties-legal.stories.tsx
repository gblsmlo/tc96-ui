import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPropertiesLegal1 } from '@tc96/blocks/records/record-properties-legal/record-properties-legal-1/record-properties-legal-1'
import { fn } from 'storybook/test'
import { recordPropertiesLegal1 } from '../fixtures/record-properties-domains.ts'
import { recordPropertiesLegal1PtBr } from '../../../vocabulary/pt-br/blocks/records/record-properties-legal/record-properties-legal-1.ts'

const meta = {
  args: {
    ...recordPropertiesLegal1PtBr,
    ...recordPropertiesLegal1,
    locale: 'pt-BR',
    onValueChange: fn(),
  },
  component: RecordPropertiesLegal1,
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Blocks/Records/Record Properties Legal',
} satisfies Meta<typeof RecordPropertiesLegal1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordPropertiesLegal1',
}

export const WithoutLabelIcons: Story = {
  args: { labelIcons: false },
  name: 'Without label icons',
  tags: ['!dev'],
}
