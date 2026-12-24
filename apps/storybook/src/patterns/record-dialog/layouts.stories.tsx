import { RecordDialog } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  ComposedRecordDialog,
  DescriptionOverBodyDialog,
  InlinePropertiesDialog,
  PropertyBarOverBodyDialog,
  ReadableDialog,
  RenameDocumentDialog,
  RowPropertiesDialog,
  recordDialogArgs,
  type RecordDialogStoryArgs,
} from './record-dialog-fixtures'

const meta = preview.type<{ args: RecordDialogStoryArgs }>().meta({
  args: recordDialogArgs,
  component: metaComponent<RecordDialogStoryArgs>(RecordDialog),
  parameters: { docs: { story: { height: '640px', inline: false } } },
  render: (args) => <ComposedRecordDialog {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/RecordDialog/Layouts',
})

/** For a few properties the user reads at a glance. */
export const InlineProperties = meta.story({
  render: () => <InlinePropertiesDialog />,
})

/** For properties that need their names beside them. */
export const RowProperties = meta.story({
  render: () => <RowPropertiesDialog />,
})

/** For a record whose body is the main content. */
export const PropertyBarOverBody = meta.story({
  render: () => <PropertyBarOverBodyDialog />,
})

/** For a long text, kept in a column that is easy to read. */
export const ReadableBody = meta.story({ render: () => <ReadableDialog /> })

/** For a form that explains itself before its fields. */
export const DescriptionOverBody = meta.story({
  render: () => <DescriptionOverBodyDialog />,
})

/** For one small change to a record that exists. */
export const TitleAndDescription = meta.story({
  render: () => <RenameDocumentDialog />,
})

/** For a record that belongs to no parent. */
export const WithoutAncestor = meta.story({
  args: { titleAncestor: undefined },
})

/** For a dialog the user leaves by its close button alone. */
export const WithoutCancel = meta.story({ args: { cancelLabel: undefined } })

/** For a record that its title says in full. */
export const WithoutDescriptionField = meta.story({
  args: { headlineDescription: false },
})

/** For a shortcut to the full page of the record. */
export const ActionBesideClose = meta.story({ args: { topActions: true } })

/** For a user who creates several records in a row. */
export const CreateMoreBeforeButtons = meta.story({
  args: { createMore: true },
})
