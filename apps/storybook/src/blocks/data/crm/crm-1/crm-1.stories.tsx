import type { Meta, StoryObj } from '@storybook/react-vite'
import { Crm1 } from '@tc96/ui/blocks/data/crm/crm-1'
import { fn } from 'storybook/test'
import {
  companies,
  counts,
  people,
  savedViews,
  sectors,
  tags,
} from '../fixtures/crm-1.ts'

const meta = {
  args: {
    counts,
    onBulkArchive: fn(),
    onBulkUnarchive: fn(),
    onCreate: fn(),
    onModeChange: fn(),
    onOpen: fn(),
    onPageChange: fn(),
    onSavedViewSelect: fn(),
    onSearchChange: fn(),
    onSelectedIdsChange: fn(),
    onSortChange: fn(),
    onVariantChange: fn(),
    page: 1,
    pageCount: 1,
    pageSize: 20,
    records: people,
    savedViews,
    tags,
    total: people.length,
    variant: 'people',
  },
  component: Crm1,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/CRM/Crm1',
} satisfies Meta<typeof Crm1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Crm1',
}

export const Companies: StoryObj<typeof Crm1> = {
  args: {
    onBulkSectorChange: fn(),
    records: companies,
    sectors,
    total: companies.length,
    variant: 'companies',
  },
}
