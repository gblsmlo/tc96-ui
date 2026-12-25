import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPropertiesLeads1 as RecordPropertiesLeads1Block } from '@tc96/blocks/records/record-properties-leads/record-properties-leads-1/record-properties-leads-1'
import { fn } from 'storybook/test'
import { recordPropertiesLeads1 } from '../fixtures/record-properties-domains.ts'
import { recordPropertiesLeads1PtBr } from '../../../vocabulary/pt-br/blocks/records/record-properties-leads/record-properties-leads-1.ts'

const meta = {
  args: {
    ...recordPropertiesLeads1PtBr,
    ...recordPropertiesLeads1,
    locale: 'pt-BR',
    onValueChange: fn(),
  },
  component: RecordPropertiesLeads1Block,
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Blocks/Records/Leads',
} satisfies Meta<typeof RecordPropertiesLeads1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordPropertiesLeads1: Story = {
  name: 'RecordPropertiesLeads1',
}

export const WithoutLabelIcons: Story = {
  args: { labelIcons: false },
  name: 'Without label icons',
  tags: ['!dev'],
}
