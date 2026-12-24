import { Collection } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import { CollectionCanvas } from './collection-fixtures'
import { EntriesCollection } from './fixtures/entries'

const meta = preview.meta({
  component: metaComponent<object>(Collection),
  decorators: [CollectionCanvas],
  parameters: { controls: { disable: true }, layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Patterns/Collection/States',
})

/** The records are still loading: the body shows skeleton rows and the create control stays disabled. */
export const Loading = meta.story({
  render: () => <EntriesCollection pending />,
})

/** The page has no records: the empty message replaces the table. */
export const Empty = meta.story({
  render: () => <EntriesCollection empty />,
})

/** A filter or a view hid every record: its own message replaces the table. */
export const NoResult = meta.story({
  render: () => <EntriesCollection empty filtered />,
})

/** The load failed: the error surface and its retry button replace the body and the footer. */
export const Failed = meta.story({
  render: () => <EntriesCollection error />,
})
