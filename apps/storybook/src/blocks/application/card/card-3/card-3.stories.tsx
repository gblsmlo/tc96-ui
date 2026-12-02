import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card3 } from '@tc96/ui/blocks/application/card/card-3'
import { fn } from 'storybook/test'
import { profile } from '../fixtures/card-3.ts'

const meta = {
  args: {
    onFollow: fn(),
    onMessage: fn(),
    profile,
  },
  component: Card3,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Card/Card3',
} satisfies Meta<typeof Card3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Card3',
}
