import { RecordPreview } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import {
  recordPreviewArgs,
  recordPreviewDocs,
} from './record-preview-fixtures.tsx'

const meta = preview.meta({
  args: recordPreviewArgs,
  component: RecordPreview,
  parameters: recordPreviewDocs,
  tags: ['!autodocs'],
  title: 'Patterns/RecordPreview/States',
})

/** The record did not load; the user can try again or close. */
export const Failed = meta.story({
  args: { onRetry: () => undefined, status: 'error' },
})

/** The record no longer exists; the user can only close. */
export const NotFound = meta.story({ args: { status: 'not-found' } })
