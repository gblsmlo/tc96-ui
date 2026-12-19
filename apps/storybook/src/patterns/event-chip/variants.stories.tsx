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
  title: 'Patterns/EventChip/Variants',
} satisfies Meta<EventChipStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

/** For an item whose tone is success. */
export const Success: Story = {
  args: { tone: 'success' },
}

/** For an item whose tone is warning. */
export const Warning: Story = {
  args: { tone: 'warning' },
}

/** For an item whose tone is destructive. */
export const Destructive: Story = {
  args: { tone: 'destructive' },
}
