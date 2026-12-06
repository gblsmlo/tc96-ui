import type { Meta, StoryObj } from '@storybook/react-vite'
import { AgendaRecordProperties } from '@tc96/ui/blocks/application/record-properties/agenda'
import { fn } from 'storybook/test'
import { agendaRecordProperties } from '../fixtures/domains.ts'

const meta = {
  args: { ...agendaRecordProperties, onValueChange: fn() },
  component: AgendaRecordProperties,
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Properties/Agenda',
} satisfies Meta<typeof AgendaRecordProperties>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Agenda',
}

export const WithoutLabelIcons: Story = {
  args: { labelIcons: false },
  name: 'Without label icons',
}
