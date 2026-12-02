import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPreview11 } from '@tc96/ui/blocks/application/record-preview/record-preview-11'
import { fn } from 'storybook/test'
import {
  failedRunRecord,
  RUN_TIME_ZONE,
  runPreviewLabels,
} from '../fixtures/record-preview-11.ts'

const meta = {
  args: {
    labels: runPreviewLabels,
    locale: 'pt-BR',
    onOpenChange: fn(),
    onOpenFailure: fn(),
    open: true,
    record: failedRunRecord,
    timeZone: RUN_TIME_ZONE,
  },
  component: RecordPreview11,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Preview/RecordPreview11',
} satisfies Meta<typeof RecordPreview11>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordPreview11',
}
