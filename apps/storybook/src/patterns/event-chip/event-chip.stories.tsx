import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  EventChip,
  EventChipOpenTrigger,
  EventChipTime,
  EventChipTitle,
} from '@tc96/patterns'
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
  subcomponents: {
    EventChipOpenTrigger,
    EventChipTime,
    EventChipTitle,
  },
  tags: ['autodocs'],
  title: 'Patterns/EventChip',
} satisfies Meta<EventChipStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
