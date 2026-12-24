import { AttachmentsProperty } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { metaComponent } from '../../../../test-utils/meta-component'
import {
  attachmentsArgs,
  attachmentsArgTypes,
  AttachmentsCanvas,
  type AttachmentsControls,
  ComposedAttachments,
} from './attachments-fixtures'

const meta = preview.type<{ args: AttachmentsControls }>().meta({
  args: attachmentsArgs,
  argTypes: attachmentsArgTypes,
  component: metaComponent<AttachmentsControls>(AttachmentsProperty),
  decorators: [AttachmentsCanvas],
  render: (args) => <ComposedAttachments {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Properties/AttachmentsProperty/States',
})

/** Nothing attached; the add button shows its icon and label. */
export const Empty = meta.story({ args: { empty: true } })

/** Only the links are left. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The add button is off, as while a file uploads. */
export const Disabled = meta.story({ args: { actionDisabled: true } })
