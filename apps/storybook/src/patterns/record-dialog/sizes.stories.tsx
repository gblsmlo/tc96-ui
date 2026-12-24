import { RecordDialog } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  DocumentDialog,
  type DocumentDialogArgs,
  recordDialogArgs,
  recordDialogParameters,
} from './record-dialog-fixtures.tsx'

const meta = preview.type<{ args: DocumentDialogArgs }>().meta({
  args: recordDialogArgs,
  component: metaComponent<DocumentDialogArgs>(RecordDialog),
  parameters: recordDialogParameters,
  render: (args) => <DocumentDialog {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/RecordDialog/Sizes',
})

export const Small = meta.story({ args: { size: 'small' } })

export const Large = meta.story({ args: { size: 'large' } })
