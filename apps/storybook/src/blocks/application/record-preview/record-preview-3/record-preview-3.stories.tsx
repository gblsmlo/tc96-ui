import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  createRecordPreview3Catalog,
  RecordPreview3,
} from '@tc96/ui/blocks/application/record-preview/record-preview-3'
import { fn } from 'storybook/test'
import {
  TASKS_TIME_ZONE,
  tasksCatalogLabels,
  tasksKinds,
  tasksPeople,
  tasksPreviewLabels,
  tasksRecord,
  tasksTags,
} from '../fixtures/record-preview-3.ts'

const meta = {
  args: {
    catalog: createRecordPreview3Catalog(tasksCatalogLabels),
    kinds: tasksKinds,
    labels: tasksPreviewLabels,
    locale: 'pt-BR',
    onExpand: fn(),
    onOpenChange: fn(),
    onRecordChange: fn(),
    open: true,
    people: tasksPeople,
    record: tasksRecord,
    tags: tasksTags,
    timeZone: TASKS_TIME_ZONE,
  },
  component: RecordPreview3,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Preview/RecordPreview3',
} satisfies Meta<typeof RecordPreview3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordPreview3',
}
