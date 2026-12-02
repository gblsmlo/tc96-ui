import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupDocuments3 } from '@tc96/ui/blocks/application/record-group/documents/record-group-documents-3'
import { fn } from 'storybook/test'
import {
  installmentCatalog,
  installmentFilters,
  installmentLabels,
  installmentLinks,
  installmentSortOptions,
} from '../../fixtures/links.ts'
import { shellDecorators, shellFilter } from '../../fixtures/shell.tsx'

const meta = {
  args: {
    catalog: installmentCatalog,
    filter: shellFilter(installmentFilters, installmentSortOptions),
    labels: installmentLabels,
    links: installmentLinks,
    onAdd: fn(),
    onViewAll: fn(),
  },
  component: RecordGroupDocuments3,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Group/Documents/RecordGroupDocuments3',
} satisfies Meta<typeof RecordGroupDocuments3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordGroupDocuments3',
}
