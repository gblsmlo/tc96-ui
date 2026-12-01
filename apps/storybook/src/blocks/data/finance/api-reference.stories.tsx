import type { Meta, StoryObj } from '@storybook/react-vite'
import { Finance } from '@tc96/ui/blocks/data/finance'
import { fn } from 'storybook/test'
import { entryCountsOf } from './fixtures/dataset.ts'
import { lawtechDataset } from './fixtures/lawtech.ts'

const { accounts, cases, categories, clients, entries, owners } = lawtechDataset

const meta = {
  args: {
    accounts,
    cases,
    categories,
    clients,
    context: 'entries',
    counts: entryCountsOf(entries),
    onCreate: fn(),
    onExport: fn(),
    onPageChange: fn(),
    onSelectedIdsChange: fn(),
    onSortChange: fn(),
    onViewChange: fn(),
    owners,
    page: 1,
    pageCount: 1,
    pageSize: 25,
    records: entries,
    total: entries.length,
  },
  component: Finance,
  parameters: { layout: 'padded' },
  tags: ['!autodocs', '!dev'],
  title: 'Blocks/Data/Finance/API Reference',
} satisfies Meta<typeof Finance>

export default meta

type Story = StoryObj<typeof meta>

export const Anatomy: Story = {}
