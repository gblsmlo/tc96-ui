import {
  ScheduleProperty,
  type SchedulePropertyProps,
  type ScheduleValue,
} from '@tc96/patterns'
import { useState } from 'react'
import { ptBRPropertyLabels } from '../../properties-labels'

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
      labels={{ ...ptBRPropertyLabels.schedule, ...props.labels }}
    />
  )
}
