import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPreview9 } from '@tc96/ui/blocks/application/record-preview/record-preview-9'
import { fn } from 'storybook/test'
import {
  publicationPreviewLabels,
  publicationRecord,
} from '../fixtures/record-preview-9.ts'

const meta = {
  args: {
    labels: publicationPreviewLabels,
    locale: 'pt-BR',
    onCreateDeadline: fn(),
    onCreateLawsuit: fn(),
    onCreateTask: fn(),
    onDiscard: fn(),
    onExpand: fn(),
    onLinkDeadline: fn(),
    onLinkLawsuit: fn(),
    onOpenChange: fn(),
    onOpenLawsuit: fn(),
    open: true,
    record: publicationRecord,
  },
  component: RecordPreview9,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Preview/RecordPreview9',
} satisfies Meta<typeof RecordPreview9>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordPreview9',
}
