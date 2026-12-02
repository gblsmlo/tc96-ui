import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPreview6 } from '@tc96/ui/blocks/application/record-preview/record-preview-6'
import { fn } from 'storybook/test'
import {
  entryAccounts,
  entryCategories,
  entryCostCenters,
  entryMembers,
  entryPreviewLabels,
  entryRecord,
} from '../fixtures/record-preview-6.ts'

const meta = {
  args: {
    accounts: entryAccounts,
    categories: entryCategories,
    costCenters: entryCostCenters,
    labels: entryPreviewLabels,
    locale: 'pt-BR',
    members: entryMembers,
    onExpand: fn(),
    onOpenChange: fn(),
    onRecordChange: fn(),
    onSettle: fn(),
    open: true,
    record: entryRecord,
  },
  component: RecordPreview6,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Preview/RecordPreview6',
} satisfies Meta<typeof RecordPreview6>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordPreview6',
}
