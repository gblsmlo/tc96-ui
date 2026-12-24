import { type ArgTypes, type Decorator } from '@storybook/react-vite'
import {
  EditableText,
  type EditableTextProps,
  type EditableTextSize,
} from '@tc96/patterns'
import { useState } from 'react'

const editableTextSizes = [
  'sm',
  'base',
  'lg',
  'xl',
] as const satisfies readonly EditableTextSize[]

export interface EditableTextControls {
  ariaLabel: string
  multiline: boolean
  placeholder: string
  readOnly: boolean
  size: EditableTextSize
  value: string
}

export const editableTextArgs: EditableTextControls = {
  ariaLabel: 'Título',
  multiline: false,
  placeholder: 'Sem título',
  readOnly: false,
  size: 'base',
  value: 'Conferir as assinaturas do contrato antes da reunião',
}

export const editableTextArgTypes: Partial<ArgTypes<EditableTextControls>> = {
  ariaLabel: {
    control: 'text',
    description: 'The `ariaLabel` of `EditableText`: names the field.',
  },
  multiline: {
    control: 'boolean',
    description:
      'The `multiline` of `EditableText`: a `textarea` that wraps, where Enter adds a line.',
  },
  placeholder: {
    control: 'text',
    description:
      'The `placeholder` of `EditableText`, shown while the value is empty.',
  },
  readOnly: {
    control: 'boolean',
    description:
      'The `readOnly` of `EditableText`: renders the value as text, with no field.',
  },
  size: {
    control: 'inline-radio',
    description: 'The `size` of `EditableText`: the text scale.',
    options: editableTextSizes,
  },
  value: {
    control: 'text',
    description:
      'The initial `value` of `EditableText`; empty passes `null`. A commit replaces it.',
  },
}

type StatefulEditableTextProps = Omit<EditableTextProps, 'onCommit'> & {
  onCommit?: EditableTextProps['onCommit']
}

export function StatefulEditableText({
  onCommit,
  value: initialValue,
  ...props
}: Readonly<StatefulEditableTextProps>) {
  const [value, setValue] = useState(initialValue)

  return (
    <EditableText
      {...props}
      onCommit={(next) => {
        onCommit?.(next)
        setValue(next)
      }}
      value={value}
    />
  )
}

interface ComposedEditableTextProps extends EditableTextControls {
  onCommit?: EditableTextProps['onCommit']
}

export const ComposedEditableText = ({
  value,
  ...props
}: Readonly<ComposedEditableTextProps>) => (
  <StatefulEditableText {...props} key={value} value={value || null} />
)

export const EditableTextCanvas: Decorator = (Story) => (
  <div className="w-80 max-w-full p-4">
    <Story />
  </div>
)
