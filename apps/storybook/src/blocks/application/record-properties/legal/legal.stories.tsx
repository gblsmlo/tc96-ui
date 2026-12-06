import type { Meta, StoryObj } from '@storybook/react-vite'
import { LegalRecordProperties } from '@tc96/ui/blocks/application/record-properties/legal'
import { fn } from 'storybook/test'
import { legalRecordProperties } from '../fixtures/domains.ts'

const meta = {
  args: { ...legalRecordProperties, onValueChange: fn() },
  component: LegalRecordProperties,
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Properties/Legal',
} satisfies Meta<typeof LegalRecordProperties>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Legal',
}

export const WithoutLabelIcons: Story = {
  args: { labelIcons: false },
  name: 'Without label icons',
}
