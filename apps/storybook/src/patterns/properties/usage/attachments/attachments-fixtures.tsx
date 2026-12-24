import { PaperclipIcon } from '@phosphor-icons/react'
import { type ArgTypes, type Decorator } from '@storybook/react-vite'
import {
  AttachmentProperty,
  type AttachmentType,
  AttachmentsProperty,
  type AttachmentsPropertyAction,
} from '@tc96/patterns'
import { useState } from 'react'
import {
  type AttachmentItem,
  sampleAttachments,
  sampleNewAttachment,
} from './attachments-data'

const attachmentTypes = [
  'pdf',
  'doc',
  'audio',
  'link',
] as const satisfies readonly AttachmentType[]

export interface AttachmentsControls {
  action: boolean
  actionDisabled: boolean
  actionIcon: boolean
  actionLabel: string
  ariaLabel: string
  empty: boolean
  readOnly: boolean
  remove: boolean
  type: AttachmentType
  typeIcon: boolean
}

export const attachmentsArgs: AttachmentsControls = {
  action: true,
  actionDisabled: false,
  actionIcon: true,
  actionLabel: 'Anexar arquivo',
  ariaLabel: 'Arquivos',
  empty: false,
  readOnly: false,
  remove: true,
  type: 'pdf',
  typeIcon: true,
}

export const attachmentsArgTypes: Partial<ArgTypes<AttachmentsControls>> = {
  action: {
    control: 'boolean',
    description:
      'Passes `action` to `AttachmentsProperty`: adds the add trigger after the chips. A click adds a sample file.',
  },
  actionDisabled: {
    control: 'boolean',
    description: 'The `disabled` of `action`. Acts only with `action`.',
  },
  actionIcon: {
    control: 'boolean',
    description:
      'Passes a paperclip as the `icon` of `action`; it shows only while the row is empty.',
  },
  actionLabel: {
    control: 'text',
    description:
      'The `label` of `action`: the text of the trigger while the row is empty, and its name.',
  },
  ariaLabel: {
    control: 'text',
    description: 'The `ariaLabel` of `AttachmentsProperty`: names the row.',
  },
  empty: {
    control: 'boolean',
    description: 'Renders the row with no `AttachmentProperty`.',
  },
  readOnly: {
    control: 'boolean',
    description:
      'Leaves out `action` and every `onRemove`, as a consumer does for a row the user cannot change.',
  },
  remove: {
    control: 'boolean',
    description:
      'Passes `onRemove` to every `AttachmentProperty`: adds the remove button. A click removes the chip.',
  },
  type: {
    control: 'select',
    description:
      'The `type` of every `AttachmentProperty`. Acts only with `typeIcon`.',
    options: attachmentTypes,
  },
  typeIcon: {
    control: 'boolean',
    description:
      'Passes `type` to every `AttachmentProperty`; off leaves it out, and the chip shows no type icon.',
  },
}

interface StatefulAttachmentsProps {
  ariaLabel: string
  initialItems: readonly AttachmentItem[]
  action?: Omit<AttachmentsPropertyAction, 'onSelect'>
  newItem?: AttachmentItem
  removable?: boolean
}

function StatefulAttachments({
  action,
  ariaLabel,
  initialItems,
  newItem,
  removable = true,
}: Readonly<StatefulAttachmentsProps>) {
  const [items, setItems] = useState(initialItems)
  const add = () => {
    if (!newItem) return
    setItems((current) =>
      current.some((item) => item.id === newItem.id)
        ? current
        : [...current, newItem],
    )
  }

  return (
    <AttachmentsProperty
      action={action ? { ...action, onSelect: add } : undefined}
      ariaLabel={ariaLabel}
    >
      {items.map((item) => (
        <AttachmentProperty
          action={item.action}
          href={item.href}
          key={item.id}
          label={item.label}
          onRemove={
            removable
              ? () =>
                  setItems((current) =>
                    current.filter((candidate) => candidate.id !== item.id),
                  )
              : undefined
          }
          type={item.type}
          removeLabel={`Remover ${item.label}`}
        />
      ))}
    </AttachmentsProperty>
  )
}

export const ComposedAttachments = ({
  action,
  actionDisabled,
  actionIcon,
  actionLabel,
  ariaLabel,
  empty,
  readOnly,
  remove,
  type,
  typeIcon,
}: Readonly<AttachmentsControls>) => (
  <StatefulAttachments
    action={
      action && !readOnly
        ? {
            disabled: actionDisabled,
            icon: actionIcon ? PaperclipIcon : undefined,
            label: actionLabel,
          }
        : undefined
    }
    ariaLabel={ariaLabel}
    initialItems={
      empty
        ? []
        : sampleAttachments.map((item) => ({
            ...item,
            type: typeIcon ? type : undefined,
          }))
    }
    key={[empty, type, typeIcon].join()}
    newItem={{ ...sampleNewAttachment, type: typeIcon ? type : undefined }}
    removable={remove && !readOnly}
  />
)

export const AttachmentsCanvas: Decorator = (Story) => (
  <div className="flex w-full max-w-xl items-start p-4">
    <Story />
  </div>
)
