import { PaperclipIcon } from '@phosphor-icons/react'
import { AttachmentProperty, AttachmentsProperty } from '@tc96/patterns'
import { useState } from 'react'
import preview from '../../../../../.storybook/preview'
import {
  type AttachmentItem,
  sampleAttachments,
  sampleNewAttachment,
} from './attachments-data'
import { AttachmentsCanvas, attachmentsControls } from './attachments-fixtures'

const meta = preview.meta({
  args: {
    ariaLabel: 'Arquivos',
  },
  component: AttachmentsProperty,
  decorators: [AttachmentsCanvas],
  parameters: { controls: attachmentsControls },
  tags: ['!autodocs'],
  title: 'Patterns/Properties/AttachmentsProperty/States',
})

/** Nothing attached; the add button shows its icon and label. */
export const Empty = meta.story({
  render: function Render(args) {
    const [items, setItems] = useState<readonly AttachmentItem[]>([])

    return (
      <AttachmentsProperty
        {...args}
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
            type="pdf"
          />
        ))}
      </AttachmentsProperty>
    )
  },
})

/** Only the links are left. */
export const ReadOnly = meta.story({
  render: (args) => (
    <AttachmentsProperty {...args}>
      {sampleAttachments.map((item) => (
        <AttachmentProperty
          action={item.action}
          href={item.href}
          key={item.id}
          label={item.label}
          type="pdf"
        />
      ))}
    </AttachmentsProperty>
  ),
})

/** The add button is off, as while a file uploads. */
export const Disabled = meta.story({
  render: function Render(args) {
    const [items, setItems] = useState(sampleAttachments)

    return (
      <AttachmentsProperty
        {...args}
        action={{
          disabled: true,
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
            type="pdf"
          />
        ))}
      </AttachmentsProperty>
    )
  },
})
