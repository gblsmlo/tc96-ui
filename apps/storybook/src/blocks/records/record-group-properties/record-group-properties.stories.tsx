import { RecordGroupView } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import {
  propertiesSchema,
  propertiesValue,
  teamMembers,
} from './fixtures/record-group-properties-1.ts'

/** One part of a record as a titled group: its values, its people, its files or what is linked to it. */
const meta = preview.meta({
  component: RecordGroupView,
  decorators: [inRecordGroupCanvas],
  parameters: { controls: { include: ['variant'] }, layout: 'padded' },
  title: 'Blocks/Records/Record Group',
})

/** For the properties of a task, each edited in its own row. */
export const RecordGroupProperties1 = meta.story({
  args: {
    onValueChange: fn(),
    options: { owner: teamMembers },
    schema: propertiesSchema,
    value: propertiesValue,
    variant: 'card',
  },
  name: 'RecordGroupProperties1',
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(args.value)
    return (
      <RecordGroupView
        {...args}
        onValueChange={(next, details) => {
          setValue(next)
          onValueChange?.(next, details)
        }}
        value={value}
      />
    )
  },
})
