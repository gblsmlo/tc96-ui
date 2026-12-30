import { EditableText, type EditableTextProps } from '@tc96/patterns'
import { useState } from 'react'

type StatefulEditableTextProps = Omit<EditableTextProps, 'onCommit'> & {
  onCommit?: EditableTextProps['onCommit']
}

export function StatefulEditableText({
  onCommit,
  value: initialValue,
  ...props
}: Readonly<StatefulEditableTextProps>) {
  const [value, setValue] = useState(initialValue)

  return (
    <EditableText
      {...props}
      onCommit={(next) => {
        onCommit?.(next)
        setValue(next)
      }}
      value={value}
    />
  )
}
