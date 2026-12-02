import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card2 } from '@tc96/ui/blocks/application/card/card-2'
import { fn } from 'storybook/test'
import { integrations } from '../fixtures/card-2.ts'

const meta = {
  args: {
    integrations,
    onConnect: fn(),
  },
  component: Card2,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Card/Card2',
} satisfies Meta<typeof Card2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Card2',
}
