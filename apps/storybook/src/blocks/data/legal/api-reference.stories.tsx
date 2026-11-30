import type { Meta, StoryObj } from '@storybook/react-vite'
import { Legal1 } from '@tc96/ui/blocks/data/legal/legal-1'
import { fn } from 'storybook/test'
import {
  clients,
  matterCounts,
  matters,
  owners,
  phases,
  tags,
} from './fixtures/legal-1.ts'

const meta = {
  args: {
    clients,
    context: 'matters',
    counts: matterCounts,
    onCreate: fn(),
    onModeChange: fn(),
    onOwnerChange: fn(),
    onPageChange: fn(),
    onSavePreference: fn(),
    onSelectedIdsChange: fn(),
    onSortChange: fn(),
    onStageChange: fn(),
    onViewChange: fn(),
    owners,
    page: 1,
    pageCount: 1,
    pageSize: 25,
    phases,
    records: matters,
    tags,
    total: matters.length,
  },
  component: Legal1,
  parameters: { layout: 'padded' },
  tags: ['!autodocs', '!dev'],
  title: 'Blocks/Data/Legal/API Reference',
} satisfies Meta<typeof Legal1>

export default meta

type Story = StoryObj<typeof meta>

export const Anatomy: Story = {}
