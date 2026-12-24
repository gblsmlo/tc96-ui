import { type ArgTypes, type Decorator } from '@storybook/react-vite'
import {
  PersonProperty,
  type PersonPropertyProps,
  type PropertyVariant,
} from '@tc96/patterns'
import { useState } from 'react'
import { propertyLabels } from '../../../../vocabulary/pt-br/vocabulary'
import { personOptions } from './person-data'

const personValues = ['gabriel', 'ana', 'marina', 'none'] as const

type PersonValueControl = (typeof personValues)[number]

const personDisplays = ['full', 'avatar'] as const

type PersonDisplay = (typeof personDisplays)[number]

const personAvatarSizes = [undefined, 'sm'] as const

type PersonAvatarSize = (typeof personAvatarSizes)[number]

const personVariants = ['badge', 'plain'] as const

export interface PersonControls {
  ariaLabel: string
  avatarSize?: PersonAvatarSize
  disabled: boolean
  display: PersonDisplay
  placeholder: string
  readOnly: boolean
  value: PersonValueControl
  variant: PropertyVariant
}

export const personArgs: PersonControls = {
  ariaLabel: propertyLabels.owner,
  disabled: false,
  display: 'full',
  placeholder: 'Sem responsável',
  readOnly: false,
  value: 'gabriel',
  variant: 'badge',
}

export const personArgTypes: Partial<ArgTypes<PersonControls>> = {
  ariaLabel: {
    control: 'text',
    description:
      'The `ariaLabel` of `PersonProperty`, prefixed to the name of the person in the accessible name.',
  },
  avatarSize: {
    control: {
      labels: { sm: 'sm (24px)', undefined: 'not set (16px)' },
      type: 'inline-radio',
    },
    description:
      'The `avatarSize` of `PersonProperty`; the sizes above `sm` (24px) do not fit the 24px surface.',
    options: personAvatarSizes,
  },
  disabled: {
    control: 'boolean',
    description: 'The `disabled` of `PersonProperty`.',
  },
  display: {
    control: 'inline-radio',
    description: 'The `display` of `PersonProperty`.',
    options: personDisplays,
  },
  placeholder: {
    control: 'text',
    description:
      'The `placeholder` of `PersonProperty`, shown and named while no one is set.',
  },
  readOnly: {
    control: 'boolean',
    description:
      'The `readOnly` of `PersonProperty`: the same look, with no list to open.',
  },
  value: {
    control: 'select',
    description: 'The person of `value`; `none` passes `null`.',
    options: personValues,
  },
  variant: {
    control: 'inline-radio',
    description: 'The `variant` of `PersonProperty`.',
    options: personVariants,
  },
}

type StatefulPersonProps<TValue extends string> = Omit<
  PersonPropertyProps<TValue>,
  'onValueChange' | 'value'
> & {
  initialValue: TValue | null
}

const StatefulPerson = <TValue extends string>({
  initialValue,
  ...props
}: Readonly<StatefulPersonProps<TValue>>) => {
  const [value, setValue] = useState(initialValue)

  return (
    <PersonProperty
      placeholder="Sem responsável"
      {...props}
      onValueChange={setValue}
      value={value}
    />
  )
}

export const ComposedPerson = ({
  value,
  ...props
}: Readonly<PersonControls>) => (
  <StatefulPerson
    {...props}
    initialValue={value === 'none' ? null : value}
    key={value}
    options={personOptions}
  />
)

export const PersonCanvas: Decorator = (Story) => (
  <div className="min-h-64 p-4">
    <Story />
  </div>
)
