import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPropertiesCalendar1 as RecordPropertiesCalendar1Block } from '@tc96/blocks/records/record-properties-calendar/record-properties-calendar-1/record-properties-calendar-1'
import { fn } from 'storybook/test'
import { recordPropertiesCalendar1 } from '../fixtures/record-properties-domains.ts'
import { recordPropertiesCalendar1PtBr } from '../../../vocabulary/pt-br/blocks/records/record-properties-calendar/record-properties-calendar-1.ts'

const meta = {
  args: {
    ...recordPropertiesCalendar1PtBr,
    ...recordPropertiesCalendar1,
    locale: 'pt-BR',
    onValueChange: fn(),
  },
  component: RecordPropertiesCalendar1Block,
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Blocks/Records/Calendar',
} satisfies Meta<typeof RecordPropertiesCalendar1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordPropertiesCalendar1: Story = {
  name: 'RecordPropertiesCalendar1',
}

export const WithoutLabelIcons: Story = {
  args: { labelIcons: false },
  name: 'Without label icons',
  tags: ['!dev'],
}
