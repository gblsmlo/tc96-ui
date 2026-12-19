import type { Meta, StoryObj } from '@storybook/react-vite'
import { Collection } from '@tc96/patterns'
import { metaComponent } from '../../test-utils/meta-component'
import { CollectionCanvas, EntriesCollection } from './collection-fixtures'

const meta = {
  component: metaComponent(Collection),
  decorators: [CollectionCanvas],
  parameters: {
    controls: { disable: true },
    docs: { source: { inlineLimit: 700 } },
    layout: 'padded',
  },
  tags: ['!autodocs'],
  title: 'Patterns/Collection/States',
} satisfies Meta<typeof EntriesCollection>

export default meta

type Story = StoryObj<typeof meta>

/** The records are still loading: the body shows skeleton rows and the create control stays disabled. */
export const Loading: Story = {
  render: () => <EntriesCollection pending />,
}

/** The page has no records: the empty message replaces the table. */
export const Empty: Story = {
  render: () => <EntriesCollection empty />,
}

/** The load failed: the error surface and its retry button replace the body and the footer. */
export const ErrorState: Story = {
  render: () => <EntriesCollection error />,
}

/** A filter or a view hid every record: the empty filtered message replaces the table. */
export const EmptyFiltered: Story = {
  render: () => <EntriesCollection empty filtered />,
}
