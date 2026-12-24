import { RecordDialog } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  ComposedDocumentDialog,
  recordDialogParameters,
} from './record-dialog-fixtures.tsx'

interface StatesArgs {
  errorMessage?: string
}

const meta = preview.type<{ args: StatesArgs }>().meta({
  component: metaComponent<StatesArgs>(RecordDialog),
  parameters: recordDialogParameters,
  render: (args) => <ComposedDocumentDialog {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/RecordDialog/States',
})

/** The save failed: the values stay and the user can try again. */
export const Failed = meta.story({
  args: { errorMessage: 'Could not create the document.' },
})
