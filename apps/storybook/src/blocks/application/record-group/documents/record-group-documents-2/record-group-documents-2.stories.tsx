import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  createRecordGroupDocuments2Catalog,
  RecordGroupDocuments2,
} from '@tc96/ui/blocks/application/record-group/documents/record-group-documents-2'
import { fn } from 'storybook/test'
import {
  briefCatalogLabels,
  initialVersions,
  versionFilters,
  versionSortOptions,
  versionsLabels,
} from '../../fixtures/brief.ts'
import { shellDecorators, shellFilter } from '../../fixtures/shell.tsx'

const meta = {
  args: {
    catalog: createRecordGroupDocuments2Catalog(briefCatalogLabels),
    filter: shellFilter(versionFilters, versionSortOptions),
    labels: versionsLabels,
    onOpenVersionChange: fn(),
    onViewAll: fn(),
    openVersion: null,
    versions: initialVersions,
  },
  component: RecordGroupDocuments2,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Group/Documents/RecordGroupDocuments2',
} satisfies Meta<typeof RecordGroupDocuments2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordGroupDocuments2',
}
