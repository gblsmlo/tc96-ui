import {
  ScheduleProperty,
  type SchedulePropertyProps,
  type ScheduleValue,
} from '@tc96/patterns'
import { useState } from 'react'

export function StatefulSchedule({
  onValueChange,
  value: initialValue,
  ...props
}: Readonly<SchedulePropertyProps>) {
  const [value, setValue] = useState<ScheduleValue>(initialValue)

  return (
    <ScheduleProperty
      locale="pt-BR"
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
