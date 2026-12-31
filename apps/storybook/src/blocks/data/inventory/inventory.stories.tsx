import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Inventory1,
  type Inventory1Props,
} from '@tc96/blocks/data/inventory/inventory-1'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { rows } from './fixtures/inventory.ts'
import { storedStory } from '../shared/stored-story.ts'
import { inventoryResource } from './fixtures/inventory-api.ts'
import { InventoryScreen } from './fixtures/inventory-screen.tsx'

import { inventory1Definition } from '@tc96/blocks/data/inventory/inventory-1'
import { withTexts } from '@tc96/core/texts'
import { inventory1Texts } from '@tc96/locales/pt-BR/blocks/data/inventory'

const inventory1DefinitionPtBr = withTexts(
  inventory1Definition,
  inventory1Texts,
)
const pageSize = 20

const meta = {
  args: {
    onAction: fn(),
    onStateChange: fn(),
    pageCount: Math.ceil(rows.length / pageSize),
    records: rows,
    search: '',
    total: rows.length,
    unsavedCount: 0,
  },
  component: metaComponent<Inventory1Props>(Inventory1),
  parameters: {
    docs: {
      usage: `
import { Inventory1, inventoryRowOf } from '@tc96/blocks/data/inventory/inventory-1'

export function InventoryScreen({ products, drafts, errors, state, onStateChange, onAction }) {
  return (
    <Inventory1
      onAction={onAction}
      onStateChange={onStateChange}
      records={products.map((product) =>
        inventoryRowOf(product, drafts[product.id], errors[product.id]),
      )}
      state={state}
      unsavedCount={Object.values(drafts).flatMap(Object.keys).length}
    />
  )
}
`,
    },
    layout: 'padded',
  },
  render: (args) => (
    <Inventory1
      definition={inventory1DefinitionPtBr}
      locale="pt-BR"
      {...args}
    />
  ),
  title: 'Blocks/Data/Inventory',
} satisfies Meta<Inventory1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  ...storedStory(inventoryResource),
  name: 'Inventory1',
  render: ({ onAction, onStateChange }) => (
    <InventoryScreen onAction={onAction} onStateChange={onStateChange} />
  ),
}
