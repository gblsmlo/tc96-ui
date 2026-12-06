import type { Meta, StoryObj } from '@storybook/react-vite'
import { LeadsRecordProperties } from '@tc96/ui/blocks/application/record-properties/leads'
import { fn } from 'storybook/test'
import { leadsRecordProperties } from '../fixtures/domains.ts'

const meta = {
  args: { ...leadsRecordProperties, onValueChange: fn() },
  component: LeadsRecordProperties,
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Properties/Leads',
} satisfies Meta<typeof LeadsRecordProperties>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Leads',
}

export const WithoutLabelIcons: Story = {
  args: { labelIcons: false },
  name: 'Without label icons',
}
