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
  title: 'Patterns/Properties/AttachmentsProperty/Variants',
})

/** Files marked as documents. */
export const Document = meta.story({ args: { type: 'doc' } })

/** Files marked as audio. */
export const Audio = meta.story({ args: { type: 'audio' } })

/** Attachments that point to another page. */
export const Link = meta.story({ args: { type: 'link' } })
