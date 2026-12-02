import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPreview10 } from '@tc96/ui/blocks/application/record-preview/record-preview-10'
import { fn } from 'storybook/test'
import {
  FAILURE_TIME_ZONE,
  failurePreviewLabels,
  openFailureRecord,
} from '../fixtures/record-preview-10.ts'

const meta = {
  args: {
    labels: failurePreviewLabels,
    locale: 'pt-BR',
    onExpand: fn(),
    onOpenChange: fn(),
    onOpenLawsuit: fn(),
    onOpenRuns: fn(),
    onResolve: fn(),
    open: true,
    readOnly: false,
    record: openFailureRecord,
    timeZone: FAILURE_TIME_ZONE,
  },
  component: RecordPreview10,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Preview/RecordPreview10',
} satisfies Meta<typeof RecordPreview10>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordPreview10',
}
