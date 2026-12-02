import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPreview7 } from '@tc96/ui/blocks/application/record-preview/record-preview-7'
import { fn } from 'storybook/test'
import {
  MATTER_TIME_ZONE,
  matterContracts,
  matterPeople,
  matterPhases,
  matterPreviewLabels,
  matterRecord,
  matterTags,
} from '../fixtures/record-preview-7.ts'

const meta = {
  args: {
    contracts: matterContracts,
    labels: matterPreviewLabels,
    locale: 'pt-BR',
    onExpand: fn(),
    onOpenChange: fn(),
    onRecordChange: fn(),
    open: true,
    people: matterPeople,
    phases: matterPhases,
    record: matterRecord,
    tags: matterTags,
    timeZone: MATTER_TIME_ZONE,
  },
  component: RecordPreview7,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Preview/RecordPreview7',
} satisfies Meta<typeof RecordPreview7>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordPreview7',
}
