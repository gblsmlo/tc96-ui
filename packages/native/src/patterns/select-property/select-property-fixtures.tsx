import { useState } from 'react'
import { Text } from '../../components/text'
import { RecordGroupRow } from '../record-group'
import { SelectProperty, type SelectPropertyProps } from './select-property'

const icon = (glyph: string) => (
  <Text aria-hidden leading="none" size="sm">
    {glyph}
  </Text>
)

export const statusOptions = [
  { icon: icon('○'), label: 'To do', value: 'todo' },
  { icon: icon('◐'), label: 'In progress', value: 'doing' },
  { icon: icon('●'), label: 'Done', value: 'done' },
]

export const selectPropertyArgs = {
  ariaLabel: 'Status',
  onValueChange: () => {},
  options: statusOptions,
  placeholder: 'No status',
  value: 'todo',
}

export const StatusRow = ({
  onValueChange,
  value: initial,
  ...props
}: SelectPropertyProps) => {
  const [value, setValue] = useState(initial)
  return (
    <RecordGroupRow label="Status">
      <SelectProperty
        onValueChange={
          onValueChange &&
          ((next) => {
            setValue(next)
            onValueChange(next)
          })
        }
        value={value}
        {...props}
      />
    </RecordGroupRow>
  )
}
