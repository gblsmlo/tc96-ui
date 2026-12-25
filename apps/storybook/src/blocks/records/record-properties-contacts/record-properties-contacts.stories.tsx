import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPropertiesContacts1 } from '@tc96/blocks/records/record-properties-contacts/record-properties-contacts-1/record-properties-contacts-1'
import { fn } from 'storybook/test'
import { recordPropertiesContacts1 } from '../fixtures/record-properties-domains.ts'
import { recordPropertiesContacts1PtBr } from '../../../vocabulary/pt-br/blocks/records/record-properties-contacts/record-properties-contacts-1.ts'

const meta = {
  args: {
    ...recordPropertiesContacts1PtBr,
    ...recordPropertiesContacts1,
    locale: 'pt-BR',
    onValueChange: fn(),
  },
  component: RecordPropertiesContacts1,
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Blocks/Records/Record Properties Contacts',
} satisfies Meta<typeof RecordPropertiesContacts1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordPropertiesContacts1',
}

export const WithoutLabelIcons: Story = {
  args: { labelIcons: false },
  name: 'Without label icons',
  tags: ['!dev'],
}
