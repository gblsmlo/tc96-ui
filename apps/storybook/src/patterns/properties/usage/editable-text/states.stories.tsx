import { EditableText } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import {
  EditableTextCanvas,
  editableTextControls,
} from './editable-text-fixtures'

const meta = preview.meta({
  args: {
    ariaLabel: 'Título',
    onCommit: fn(),
    placeholder: 'Sem título',
    value: 'Conferir as assinaturas do contrato antes da reunião',
  },
  component: EditableText,
  decorators: [EditableTextCanvas],
  parameters: { controls: editableTextControls },
  render: function Render({ onCommit, ...args }) {
    const [value, setValue] = useState(args.value)
    return (
      <EditableText
        {...args}
        onCommit={(next) => {
          setValue(next)
          onCommit(next)
        }}
        value={value}
      />
    )
  },
  tags: ['!autodocs'],
  title: 'Patterns/Properties/EditableText/States',
})

/** No text yet; the placeholder stands in for it. */
export const Empty = meta.story({ args: { value: null } })

/** The text with no field to edit it. */
export const ReadOnly = meta.story({ args: { readOnly: true } })
