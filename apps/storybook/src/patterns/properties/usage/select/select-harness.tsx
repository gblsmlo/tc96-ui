import { SelectProperty, type SelectPropertyProps } from '@tc96/patterns'
import { useState } from 'react'

type StatefulSelectProps = SelectPropertyProps extends infer Props
  ? Props extends SelectPropertyProps
    ? Omit<Props, 'onValueChange' | 'value'> & {
        initialValue: string | null
      }
    : never
  : never

export const StatefulSelect = ({
  initialValue,
  ...props
}: Readonly<StatefulSelectProps>) => {
  const [value, setValue] = useState(initialValue)

  return <SelectProperty {...props} onValueChange={setValue} value={value} />
}
