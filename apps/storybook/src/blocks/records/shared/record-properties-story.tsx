import type { RecordPropertiesDefinition } from '@tc96/patterns/properties/core'
import type { RecordPropertiesProps } from '@tc96/patterns/record-properties/core'
import { type ComponentType, useState } from 'react'

type StoryProps<S extends RecordPropertiesDefinition> = Omit<
  RecordPropertiesProps<S>,
  'schema' | 'variant'
> & { schema?: S }

/** The block with the value kept in memory, so its properties are edited in the story. */
export function editable<S extends RecordPropertiesDefinition>(
  Block: ComponentType<StoryProps<S>>,
) {
  return function EditableRecordProperties(args: Readonly<StoryProps<S>>) {
    const [value, setValue] = useState(args.value)

    return (
      <Block
        {...args}
        onValueChange={(next, details) => {
          setValue(next)
          args.onValueChange?.(next, details)
        }}
        value={value}
      />
    )
  }
}
