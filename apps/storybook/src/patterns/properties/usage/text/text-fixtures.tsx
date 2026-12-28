import { ShapesIcon } from '@phosphor-icons/react'
import { type ArgTypes, type Decorator } from '@storybook/react-vite'
import {
  type PropertyVariant,
  TextProperty,
  type TextPropertyProps,
} from '@tc96/patterns'
import { useState } from 'react'
import { propertyLabels } from '../../../../config/vocabulary'
import { ptBRPropertyLabels } from '../../properties-labels'

const textEditings = ['none', 'trigger', 'inline'] as const

type TextEditingControl = (typeof textEditings)[number]

const textTrailingVisibilities = ['always', 'hover'] as const

type TextTrailingVisibility = (typeof textTrailingVisibilities)[number]

const textVariants = ['badge', 'plain'] as const

export interface TextControls {
  ariaLabel: string
  copyable: boolean
  disabled: boolean
  editing: TextEditingControl
  icon: boolean
  labelsAdd: string
  labelsCopy: string
  labelsFallback: string
  labelsInputPlaceholder: string
  trailingVisibility?: TextTrailingVisibility
  value: string
  variant: PropertyVariant
}

export const textArgs: TextControls = {
  ariaLabel: propertyLabels.type,
  copyable: false,
  disabled: false,
  editing: 'none',
  icon: true,
  labelsAdd: '',
  labelsCopy: ptBRPropertyLabels.text.copy,
  labelsFallback: ptBRPropertyLabels.text.fallback,
  labelsInputPlaceholder: '',
  value: 'Solicitação de documento',
  variant: 'badge',
}

export const textArgTypes: Partial<ArgTypes<TextControls>> = {
  ariaLabel: {
    control: 'text',
    description:
      'The `ariaLabel` of `TextProperty`, prefixed to the value in the accessible name, and the name of the field.',
  },
  copyable: {
    control: 'boolean',
    description:
      'The `copyable` of `TextProperty`: a copy button after the value, named by `labels.copy`.',
  },
  disabled: {
    control: 'boolean',
    description:
      'The `disabled` of `TextProperty`: the value shows read-only even with `editing`.',
  },
  editing: {
    control: 'inline-radio',
    description:
      '`none` passes no `onCommit`; `trigger` and `inline` pass one with that `editing`, kept in the story state until `value` changes.',
    options: textEditings,
  },
  icon: {
    control: 'boolean',
    description: 'Passes an `icon` before the value.',
  },
  labelsAdd: {
    control: 'text',
    description:
      '`labels.add` of `TextProperty`: the name of the add button; empty falls back to `labels.fallback`.',
  },
  labelsCopy: {
    control: 'text',
    description:
      '`labels.copy` of `TextProperty`: the name of the copy button; acts only with `copyable`.',
  },
  labelsFallback: {
    control: 'text',
    description:
      '`labels.fallback` of `TextProperty`: the text while `value` is empty.',
  },
  labelsInputPlaceholder: {
    control: 'text',
    description:
      '`labels.inputPlaceholder` of `TextProperty`: the placeholder of the field; empty falls back to `labels.fallback`.',
  },
  trailingVisibility: {
    control: 'inline-radio',
    description:
      'The `trailingVisibility` of `TextProperty`; acts only with `copyable`. Unset, it is `hover` on `plain` and `always` on `badge`.',
    options: textTrailingVisibilities,
  },
  value: {
    control: 'text',
    description: 'The `value` of `TextProperty`; empty passes `null`.',
  },
  variant: {
    control: 'inline-radio',
    description: 'The `variant` of `TextProperty`.',
    options: textVariants,
  },
}

type StatefulTextProps = Omit<TextPropertyProps, 'value'> & {
  initialValue: string | null
}

const StatefulText = ({
  initialValue,
  onCommit,
  ...props
}: Readonly<StatefulTextProps>) => {
  const [value, setValue] = useState(initialValue)

  return (
    <TextProperty
      {...props}
      onCommit={(next) => {
        onCommit?.(next)
        setValue(next)
      }}
      value={value}
      labels={{ ...ptBRPropertyLabels.text, ...props.labels }}
    />
  )
}

interface ComposedTextProps extends TextControls {
  onCommit?: (value: string | null) => void
}

export const ComposedText = ({
  editing,
  icon,
  labelsAdd,
  labelsCopy,
  labelsFallback,
  labelsInputPlaceholder,
  value,
  ...props
}: Readonly<ComposedTextProps>) => {
  const shared = {
    ...props,
    icon: icon ? ShapesIcon : undefined,
    labels: {
      add: labelsAdd || undefined,
      copy: labelsCopy || undefined,
      fallback: labelsFallback || undefined,
      inputPlaceholder: labelsInputPlaceholder || undefined,
    },
  }

  return editing === 'none' ? (
    <TextProperty {...shared} onCommit={undefined} value={value || null} />
  ) : (
    <StatefulText
      {...shared}
      editing={editing}
      initialValue={value || null}
      key={`${editing}-${value}`}
    />
  )
}

export const TextCanvas: Decorator = (Story) => (
  <div className="max-w-md p-4">
    <Story />
  </div>
)
