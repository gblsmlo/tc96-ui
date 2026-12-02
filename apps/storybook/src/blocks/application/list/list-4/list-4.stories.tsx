import type { Meta, StoryObj } from '@storybook/react-vite'
import { List4 } from '@tc96/ui/blocks/application/list/list-4'
import { fn } from 'storybook/test'
import { integrations } from '../fixtures/list-4.ts'

const meta = {
  args: { integrations, onConnect: fn(), onRetry: fn() },
  component: List4,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/List/List4',
} satisfies Meta<typeof List4>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'List4',
}
