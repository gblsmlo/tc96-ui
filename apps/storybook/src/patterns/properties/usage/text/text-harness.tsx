import { ShapesIcon } from '@phosphor-icons/react'
import {
  type PropertyVariant,
  TextProperty,
  type TextPropertyProps,
} from '@tc96/patterns'
import { useState } from 'react'
import { propertyLabels } from '../../../../config/vocabulary'
import { ptBRPropertyLabels } from '../../properties-labels'

type TextEditingControl = 'none' | 'trigger' | 'inline'

type TextTrailingVisibility = 'always' | 'hover'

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
