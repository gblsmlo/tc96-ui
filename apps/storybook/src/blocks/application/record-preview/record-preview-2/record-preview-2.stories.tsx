import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  createRecordPreview2Catalog,
  RecordPreview2,
} from '@tc96/ui/blocks/application/record-preview/record-preview-2'
import { fn } from 'storybook/test'
import {
  TASK_TIME_ZONE,
  taskCatalogLabels,
  taskPeople,
  taskPreviewLabels,
  taskRecord,
  taskToday,
} from '../fixtures/record-preview.ts'

const meta = {
  args: {
    catalog: createRecordPreview2Catalog(taskCatalogLabels),
    labels: taskPreviewLabels,
    locale: 'pt-BR',
    onExpand: fn(),
    onOpenChange: fn(),
    onRecordChange: fn(),
    open: true,
    people: taskPeople,
    record: taskRecord,
    timeZone: TASK_TIME_ZONE,
    today: taskToday,
  },
  component: RecordPreview2,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Preview/RecordPreview2',
} satisfies Meta<typeof RecordPreview2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordPreview2',
}
