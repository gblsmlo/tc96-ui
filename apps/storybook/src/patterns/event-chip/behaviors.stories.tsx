import type { Meta, StoryObj } from '@storybook/react-vite'
import { EventChip } from '@tc96/patterns'
import { expect, fn } from 'storybook/test'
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
  title: 'Patterns/EventChip/Behaviors',
} satisfies Meta<EventChipStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const OpensOnClick: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Abrir Item 1' }))
    await expect(args.onOpen).toHaveBeenCalledOnce()
  },
}

export const OpensOnEnter: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const open = canvas.getByRole('button', { name: 'Abrir Item 1' })
    open.focus()
    await expect(open).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onOpen).toHaveBeenCalledOnce()
  },
}
