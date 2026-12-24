import { type ArgTypes, type Decorator } from '@storybook/react-vite'
import {
  PhoneProperty,
  type PhonePropertyProps,
  type PropertyVariant,
} from '@tc96/patterns'
import { useState } from 'react'
import { ptBRPhoneCountries, ptBRPropertyLabels } from '../../properties-labels'

const phoneCountries = ['BR', 'PT', 'US'] as const

const phoneVariants = [
  'badge',
  'plain',
] as const satisfies readonly PropertyVariant[]

export interface PhoneControls {
  addTrigger: boolean
  ariaLabel: string
  defaultCountry: (typeof phoneCountries)[number]
  disabled: boolean
  errorMessage: string
  labelsAdd: string
  labelsInputPlaceholder: string
  placeholder: string
  readOnly: boolean
  value: string[]
  variant: PropertyVariant
}

export const phoneArgs: PhoneControls = {
  addTrigger: true,
  ariaLabel: 'Telefones',
  defaultCountry: 'BR',
  disabled: false,
  errorMessage: '',
  labelsAdd: ptBRPropertyLabels.phone.add,
  labelsInputPlaceholder: '',
  placeholder: 'Sem telefone',
  readOnly: false,
  value: ['+5511987654321', '+351912345678'],
  variant: 'plain',
}

export const phoneArgTypes: Partial<ArgTypes<PhoneControls>> = {
  addTrigger: {
    control: 'boolean',
    description: 'Shows the add trigger; off passes `addDisabled`.',
  },
  ariaLabel: {
    control: 'text',
    description:
      'The `ariaLabel` of `PhoneProperty`: names the row, or prefixes the summary of the `trigger` display.',
  },
  defaultCountry: {
    control: 'inline-radio',
    description:
      'The `defaultCountry` of `PhoneProperty`: the country of a number typed in the national format.',
    options: phoneCountries,
  },
  disabled: {
    control: 'boolean',
    description: 'The `disabled` of `PhoneProperty`.',
  },
  errorMessage: {
    control: 'text',
    description:
      'The `errorMessage` of `PhoneProperty`, shown in the open popup; empty passes `null`.',
  },
  labelsAdd: {
    control: 'text',
    description:
      '`labels.add` of `PhoneProperty`: names the add trigger and the popup.',
  },
  labelsInputPlaceholder: {
    control: 'text',
    description:
      '`labels.inputPlaceholder` of `PhoneProperty`, shown in the empty fields of the popup; empty passes nothing.',
  },
  placeholder: {
    control: 'text',
    description:
      'The `placeholder` of `PhoneProperty`, shown while there is no number.',
  },
  readOnly: {
    control: 'boolean',
    description: 'The `readOnly` of `PhoneProperty`.',
  },
  value: {
    control: 'object',
    description:
      'The numbers of `value`, in E.164; the story keeps the edits in its own state until this control changes.',
  },
  variant: {
    control: 'inline-radio',
    description:
      'The `variant` of `PhoneProperty`; acts on the read-only row, not on the editable chips.',
    options: phoneVariants,
  },
}

type StatefulPhoneProps = Omit<
  PhonePropertyProps,
  'onValueChange' | 'value'
> & {
  initialValue: readonly string[]
}

const StatefulPhone = ({
  initialValue,
  ...props
}: Readonly<StatefulPhoneProps>) => {
  const [value, setValue] = useState(initialValue)

  return (
    <PhoneProperty
      ariaLabel="Telefones"
      placeholder="Sem telefone"
      {...ptBRPhoneCountries}
      {...props}
      onValueChange={setValue}
      value={value}
      labels={{ ...ptBRPropertyLabels.phone, ...props.labels }}
    />
  )
}

type ComposedPhoneProps = PhoneControls & Pick<PhonePropertyProps, 'display'>

export const ComposedPhone = ({
  addTrigger,
  errorMessage,
  labelsAdd,
  labelsInputPlaceholder,
  value,
  ...props
}: Readonly<ComposedPhoneProps>) => (
  <StatefulPhone
    {...props}
    addDisabled={!addTrigger}
    errorMessage={errorMessage || null}
    initialValue={value}
    key={`${value.join()}-${props.defaultCountry}`}
    labels={{
      add: labelsAdd,
      inputPlaceholder: labelsInputPlaceholder || undefined,
    }}
  />
)

export const PhoneCanvas: Decorator = (Story) => (
  <div className="flex min-h-72 max-w-md items-start p-4">
    <Story />
  </div>
)
