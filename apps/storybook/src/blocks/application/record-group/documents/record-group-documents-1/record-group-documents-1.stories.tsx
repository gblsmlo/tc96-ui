import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupDocuments1 } from '@tc96/ui/blocks/application/record-group/documents/record-group-documents-1'
import { fn } from 'storybook/test'
import {
  documentFilters,
  documentSortOptions,
  documentsLabels,
  documentsMembers,
  initialDocuments,
} from '../../fixtures/documents.tsx'
import { shellDecorators, shellFilter } from '../../fixtures/shell.tsx'

const meta = {
  args: {
    documents: initialDocuments,
    filter: shellFilter(documentFilters, documentSortOptions),
    labels: documentsLabels,
    members: documentsMembers,
    onAdd: fn(),
    onDocumentAction: fn(),
    onOpenDocument: fn(),
    onSharedWithChange: fn(),
    onViewAll: fn(),
  },
  component: RecordGroupDocuments1,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Group/Documents/RecordGroupDocuments1',
} satisfies Meta<typeof RecordGroupDocuments1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordGroupDocuments1',
}
