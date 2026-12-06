import type { Meta, StoryObj } from '@storybook/react-vite'
import { ContactsRecordProperties } from '@tc96/ui/blocks/application/record-properties/contacts'
import { fn } from 'storybook/test'
import { contactsRecordProperties } from '../fixtures/domains.ts'

const meta = {
  args: { ...contactsRecordProperties, onValueChange: fn() },
  component: ContactsRecordProperties,
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Properties/Contacts',
} satisfies Meta<typeof ContactsRecordProperties>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Contacts',
}

export const WithoutLabelIcons: Story = {
  args: { labelIcons: false },
  name: 'Without label icons',
}
