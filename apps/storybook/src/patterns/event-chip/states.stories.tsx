import type { Meta, StoryObj } from '@storybook/react-vite'
import { EventChip } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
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
  title: 'Patterns/EventChip/States',
} satisfies Meta<EventChipStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

/** The item stays on the calendar, with its title struck through. */
export const Completed: Story = {
  args: { completed: true },
}
