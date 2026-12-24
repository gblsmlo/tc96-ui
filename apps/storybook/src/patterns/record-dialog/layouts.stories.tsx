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
  title: 'Patterns/RecordDialog/Layouts',
})

/** For properties the reader needs to see named, one per line. */
export const List = meta.story({ args: { layout: 'row' } })

/** For a dialog whose body is the main content, with the values over it. */
export const PropertiesOnTop = meta.story({ args: { layout: 'bar' } })
