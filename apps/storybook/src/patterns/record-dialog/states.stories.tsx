import { RecordDialog } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  ComposedRecordDialog,
  recordDialogArgs,
  type RecordDialogStoryArgs,
} from './record-dialog-fixtures'

const meta = preview.type<{ args: RecordDialogStoryArgs }>().meta({
  args: recordDialogArgs,
  component: metaComponent<RecordDialogStoryArgs>(RecordDialog),
  parameters: { docs: { story: { height: '640px', inline: false } } },
  render: (args) => <ComposedRecordDialog {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/RecordDialog/States',
})

/** The record cannot be saved yet; the user can still fill it in or cancel. */
export const SubmitDisabled = meta.story({ args: { submitDisabled: true } })

/** The save failed; the user reads why and can try again. */
export const ErrorMessage = meta.story({
  args: { errorMessage: 'Could not create the project.' },
})
