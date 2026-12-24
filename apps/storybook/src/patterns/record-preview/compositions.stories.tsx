import { RecordPreview, RecordPreviewView } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import {
  recordPreviewArgs,
  recordPreviewDocs,
} from './record-preview-fixtures.tsx'
import { previewValue, tabsPreviewSchema } from './record-preview-schemas.ts'

const meta = preview.meta({
  args: recordPreviewArgs,
  component: RecordPreview,
  parameters: recordPreviewDocs,
  tags: ['!autodocs'],
  title: 'Patterns/RecordPreview/Compositions',
})

/** For a record with more groups than fit in one column, split by subject. */
export const Tabs = meta.story({
  render: ({ description, footer, onOpenChange, open, title }) => (
    <RecordPreviewView
      description={description}
      footer={footer}
      onOpenChange={onOpenChange}
      open={open}
      schema={tabsPreviewSchema}
      title={title}
      value={previewValue}
    />
  ),
})
