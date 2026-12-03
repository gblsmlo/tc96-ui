import type { Meta, StoryObj } from '@storybook/react-vite'
import { Inventory } from '@tc96/ui/blocks/data/inventory'
import { fn } from 'storybook/test'
import { products, rowActions } from './fixtures/inventory.ts'

const meta = {
  args: {
    onAdd: fn(),
    onDiscard: fn(),
    onDraftsChange: fn(),
    onRowAction: fn(),
    onSave: fn(),
    onVisibleChange: fn(),
    products,
    rowActions,
  },
  component: Inventory,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Inventory',
} satisfies Meta<typeof Inventory>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Inventory',
}
