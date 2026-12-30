import {
  PersonProperty,
  type PersonPropertyProps,
  type PropertyVariant,
} from '@tc96/patterns'
import { useState } from 'react'
import { propertyLabels } from '../../../../config/vocabulary'
import { personOptions } from './person-data'

type PersonValueControl = 'gabriel' | 'ana' | 'marina' | 'none'

type PersonDisplay = 'full' | 'avatar'

type PersonAvatarSize = 'sm' | undefined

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
