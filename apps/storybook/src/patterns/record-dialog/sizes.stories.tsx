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
  title: 'Patterns/RecordDialog/Sizes',
})

export const Small = meta.story({ args: { size: 'small' } })

export const Large = meta.story({ args: { size: 'large' } })
