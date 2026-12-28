import {
  RecordPreview,
  RecordPreviewBody,
  RecordPreviewContent,
  RecordPreviewCover,
  RecordPreviewView,
} from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import {
  recordPreviewArgs,
  recordPreviewDocs,
} from './record-preview-fixtures.tsx'

const meta = preview.meta({
  args: recordPreviewArgs,
  component: RecordPreview,
  parameters: recordPreviewDocs,
  subcomponents: {
    RecordPreviewBody,
    RecordPreviewContent,
    RecordPreviewCover,
    RecordPreviewView,
  },
  tags: ['autodocs'],
  title: 'Patterns/RecordPreview',
})

export const Default = meta.story()
