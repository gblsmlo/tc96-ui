import { AssignedProperty } from '@tc96/ui/patterns'
import { useState } from 'react'
import { type AssignedControls, assignees } from './assigned-controls'

function StatefulAssigned({
  value: initialValue,
  ...args
}: Readonly<AssignedControls>) {
  const [value, setValue] = useState(initialValue)

  return (
    <AssignedProperty
      {...args}
      onValueChange={setValue}
      options={assignees}
      value={value}
    />
  )
}

export function ComposedAssigned(args: Readonly<AssignedControls>) {
  return <StatefulAssigned key={String(args.value)} {...args} />
}
