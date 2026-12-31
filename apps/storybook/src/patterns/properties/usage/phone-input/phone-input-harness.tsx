import {
  PhoneInput,
  type PhoneInputProps,
} from '@tc96/patterns/properties/display/phone-input/phone-input'
import { useState } from 'react'

type StatefulPhoneInputProps = Omit<PhoneInputProps, 'onValueChange'> & {
  onValueChange?: PhoneInputProps['onValueChange']
}

export function StatefulPhoneInput({
  onValueChange,
  value: initialValue,
  ...props
}: Readonly<StatefulPhoneInputProps>) {
  const [value, setValue] = useState(initialValue)

  return (
    <PhoneInput
      {...props}
      onValueChange={(next) => {
        setValue(next)
        onValueChange?.(next)
      }}
      value={value}
      labels={props.labels}
    />
  )
}
