import type { Meta, StoryObj } from '@storybook/react-vite'
import { CalendarRecordProperties } from '@tc96/blocks/application/record-properties/calendar'
import { fn } from 'storybook/test'
import { calendarRecordProperties } from '../fixtures/domains.ts'

const meta = {
  args: { ...calendarRecordProperties, onValueChange: fn() },
  component: CalendarRecordProperties,
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Properties/Calendar',
} satisfies Meta<typeof CalendarRecordProperties>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Calendar',
}

export const WithoutLabelIcons: Story = {
  args: { labelIcons: false },
  name: 'Without label icons',
}
