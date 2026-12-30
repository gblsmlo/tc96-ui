import { PaperclipIcon } from '@phosphor-icons/react'
import {
  AttachmentProperty,
  AttachmentsProperty,
  type AttachmentsPropertyProps,
  type AttachmentType,
} from '@tc96/patterns'
import { useState } from 'react'
import preview from '../../../../../.storybook/preview'
import { sampleAttachments, sampleNewAttachment } from './attachments-data'
import { AttachmentsCanvas, attachmentsControls } from './attachments-fixtures'

function TypedFiles({
  type,
  ...props
}: Readonly<AttachmentsPropertyProps & { type: AttachmentType }>) {
  const [items, setItems] = useState(sampleAttachments)

  return (
    <AttachmentsProperty
      {...props}
      action={{
        icon: PaperclipIcon,
        label: 'Anexar arquivo',
        onSelect: () =>
          setItems((current) =>
            current.some((item) => item.id === sampleNewAttachment.id)
              ? current
              : [...current, sampleNewAttachment],
          ),
      }}
    >
      {items.map((item) => (
        <AttachmentProperty
          action={item.action}
          href={item.href}
          key={item.id}
          label={item.label}
          onRemove={() =>
            setItems((current) =>
              current.filter((candidate) => candidate.id !== item.id),
            )
          }
          removeLabel={`Remover ${item.label}`}
          type={type}
        />
      ))}
    </AttachmentsProperty>
  )
}

const meta = preview.meta({
  args: {
    ariaLabel: 'Arquivos',
  },
  component: AttachmentsProperty,
  decorators: [AttachmentsCanvas],
  parameters: { controls: attachmentsControls },
  tags: ['!autodocs'],
  title: 'Patterns/Properties/AttachmentsProperty/Variants',
})

/** Files marked as documents. */
export const Document = meta.story({
  render: (args) => <TypedFiles {...args} type="doc" />,
})

/** Files marked as audio. */
export const Audio = meta.story({
  render: (args) => <TypedFiles {...args} type="audio" />,
})

/** Attachments that point to another page. */
export const Link = meta.story({
  render: (args) => <TypedFiles {...args} type="link" />,
})
