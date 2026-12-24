import {
  RecordDialog,
  RecordDialogBarShell,
  RecordDialogCreateMore,
  RecordDialogForm,
  RecordDialogHeadline,
  RecordDialogInlineShell,
  RecordDialogRowShell,
} from '@tc96/patterns'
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
  subcomponents: {
    RecordDialogBarShell,
    RecordDialogCreateMore,
    RecordDialogForm,
    RecordDialogHeadline,
    RecordDialogInlineShell,
    RecordDialogRowShell,
  },
  tags: ['autodocs'],
  title: 'Patterns/RecordDialog',
})

export const Default = meta.story()
