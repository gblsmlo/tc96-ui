import type { Meta, StoryObj } from '@storybook/react-vite'
import { CollectionView, type CollectionViewProps } from '@tc96/ui/patterns'
import { fn } from 'storybook/test'
import { metaComponent } from '../../test-utils/meta-component'
import {
  entries,
  entriesParts,
  entriesView,
  entryCatalogs,
  entryCounts,
  groupedEntries,
  savedEntryViews,
} from './collection-view-fixtures.tsx'

type EntriesViewProps = CollectionViewProps<typeof entriesView>

const meta = {
  args: {
    catalogs: entryCatalogs,
    counts: entryCounts,
    definition: entriesView,
    onAction: fn(),
    onStateChange: fn(),
    parts: entriesParts,
    records: entries,
  },
  component: metaComponent<EntriesViewProps>(CollectionView),
  parameters: { docs: { source: { inlineLimit: 300 } }, layout: 'padded' },
  render: (args) => <CollectionView {...args} />,
  title: 'Patterns/CollectionView',
} satisfies Meta<EntriesViewProps>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { pageCount: 3, pageSize: 8, total: 24 },
}

export const Loading: Story = {
  args: { pending: true, records: [] },
}

export const Empty: Story = {
  args: { records: [] },
}

// biome-ignore lint/suspicious/noShadowRestrictedNames: the export name is the story id `patterns-collectionview--error`
export const Error: Story = {
  args: { error: true },
}

export const SavedViews: Story = {
  args: {
    defaultState: { savedViewId: 'legal-open' },
    savedViewModified: true,
    savedViews: savedEntryViews,
  },
}

export const Grouped: Story = {
  args: { defaultState: { groupBy: 'area' }, records: groupedEntries },
}
