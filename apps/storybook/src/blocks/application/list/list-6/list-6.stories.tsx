import type { Meta, StoryObj } from '@storybook/react-vite'
import { List6 } from '@tc96/ui/blocks/application/list/list-6'
import { fn } from 'storybook/test'
import { movers } from '../fixtures/list-6.ts'

const meta = {
  args: { movers, onQueryChange: fn(), onRetry: fn(), query: '' },
  component: List6,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/List/List6',
} satisfies Meta<typeof List6>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'List6',
}
