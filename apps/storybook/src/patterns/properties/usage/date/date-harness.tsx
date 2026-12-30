import { DateProperty, type DatePropertyProps } from '@tc96/patterns'
import { useState } from 'react'
import { ptBRPropertyLabels } from '../../properties-labels'

type StatefulDateProps = Omit<DatePropertyProps, 'onValueChange'> & {
  onPick?: DatePropertyProps['onValueChange']
}

export function StatefulDate({
  onPick,
  value: initialValue,
  ...props
}: Readonly<StatefulDateProps>) {
  const [value, setValue] = useState(initialValue)

  return (
    <DateProperty
      {...props}
      onValueChange={(next) => {
        setValue(next)
        onPick?.(next)
      }}
      value={value}
      labels={{ ...ptBRPropertyLabels.date, ...props.labels }}
    />
  )
}
