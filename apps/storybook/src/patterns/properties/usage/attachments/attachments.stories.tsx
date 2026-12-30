import { PaperclipIcon } from '@phosphor-icons/react'
import { AttachmentProperty, AttachmentsProperty } from '@tc96/patterns'
import { useState } from 'react'
import preview from '../../../../../.storybook/preview'
import { sampleAttachments, sampleNewAttachment } from './attachments-data'
import { AttachmentsCanvas, attachmentsControls } from './attachments-fixtures'

const meta = preview.meta({
  args: {
    ariaLabel: 'Arquivos',
  },
  component: AttachmentsProperty,
  decorators: [AttachmentsCanvas],
  parameters: { controls: attachmentsControls },
  render: function Render(args) {
    const [items, setItems] = useState(sampleAttachments)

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
  subcomponents: { AttachmentProperty },
  tags: ['autodocs'],
  title: 'Patterns/Properties/AttachmentsProperty',
})

export const Default = meta.story()
