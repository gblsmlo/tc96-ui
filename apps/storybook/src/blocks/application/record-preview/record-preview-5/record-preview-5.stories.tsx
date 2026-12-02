import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPreview5 } from '@tc96/ui/blocks/application/record-preview/record-preview-5'
import { fn } from 'storybook/test'
import {
  DOCUMENTS_TIME_ZONE,
  documentRecord,
  documentsPeople,
  documentsPreviewLabels,
  documentsTypeColors,
} from '../fixtures/record-preview-5.ts'

const meta = {
  args: {
    labels: documentsPreviewLabels,
    locale: 'pt-BR',
    onDownload: fn(),
    onExpand: fn(),
    onOpenChange: fn(),
    onOpenRecord: fn(),
    onRecordChange: fn(),
    open: true,
    people: documentsPeople,
    record: documentRecord,
    timeZone: DOCUMENTS_TIME_ZONE,
    typeColors: documentsTypeColors,
  },
  component: RecordPreview5,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Preview/RecordPreview5',
} satisfies Meta<typeof RecordPreview5>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordPreview5',
}
