import type { Meta, StoryObj } from '@storybook/react-vite'
import { EventChip } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  BlockEventChip,
  ComposedEventChip,
  EventChipCanvas,
  type EventChipStoryArgs,
  eventChipArgs,
} from './event-chip-fixtures'

const meta = {
  args: { ...eventChipArgs, onOpen: fn() },
  component: EventChip,
  decorators: [EventChipCanvas],
  render: (args) => <ComposedEventChip {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/EventChip/Layouts',
} satisfies Meta<EventChipStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

/** Fills the time-grid block, with the time under the title. */
export const Block: Story = {
  render: (args) => <BlockEventChip {...args} />,
}

/** Leaves the start time off the chip. */
export const WithoutTime: Story = {
  args: { time: false },
}

/** Leaves the open control off, so the chip is not a button. */
export const WithoutOpenTrigger: Story = {
  args: { openTrigger: false },
}
