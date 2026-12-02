import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPreview8 } from '@tc96/ui/blocks/application/record-preview/record-preview-8'
import { fn } from 'storybook/test'
import {
  DEADLINE_TIME_ZONE,
  deadlineKinds,
  deadlinePeople,
  deadlinePreviewLabels,
  proposedDeadlineRecord,
} from '../fixtures/record-preview-8.ts'

const meta = {
  args: {
    kinds: deadlineKinds,
    labels: deadlinePreviewLabels,
    locale: 'pt-BR',
    onConfirm: fn(),
    onExpand: fn(),
    onOpenChange: fn(),
    onReject: fn(),
    open: true,
    people: deadlinePeople,
    record: proposedDeadlineRecord,
    timeZone: DEADLINE_TIME_ZONE,
  },
  component: RecordPreview8,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Preview/RecordPreview8',
} satisfies Meta<typeof RecordPreview8>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordPreview8',
}
