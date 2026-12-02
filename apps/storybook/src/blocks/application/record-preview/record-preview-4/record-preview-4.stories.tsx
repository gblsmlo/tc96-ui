import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  createRecordPreview4Catalog,
  RecordPreview4,
} from '@tc96/ui/blocks/application/record-preview/record-preview-4'
import { fn } from 'storybook/test'
import {
  LAWSUIT_TIME_ZONE,
  lawsuitCatalogLabels,
  lawsuitContracts,
  lawsuitCourts,
  lawsuitPeople,
  lawsuitPreviewLabels,
  lawsuitRecord,
  lawsuitTags,
} from '../fixtures/record-preview-4.ts'

const meta = {
  args: {
    catalog: createRecordPreview4Catalog(lawsuitCatalogLabels),
    contracts: lawsuitContracts,
    courts: lawsuitCourts,
    labels: lawsuitPreviewLabels,
    locale: 'pt-BR',
    onExpand: fn(),
    onOpenChange: fn(),
    onRecordChange: fn(),
    open: true,
    people: lawsuitPeople,
    record: lawsuitRecord,
    tags: lawsuitTags,
    timeZone: LAWSUIT_TIME_ZONE,
  },
  component: RecordPreview4,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Preview/RecordPreview4',
} satisfies Meta<typeof RecordPreview4>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordPreview4',
}
