import { RecordProperties } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import {
  eventOptions,
  eventSchema,
  eventValue,
} from './fixtures/record-properties-calendar-1.ts'

/** The properties at the top of the page of a record, a label and a value each, edited in place. */
const meta = preview.meta({
  component: RecordProperties,
  decorators: [inRecordGroupCanvas],
  parameters: {
    controls: { include: ['readOnly', 'variant'] },
    layout: 'padded',
  },
  title: 'Blocks/Records/Record Properties',
})

/** For the properties of an event, with its format, its place and who takes part. */
export const RecordPropertiesCalendar1 = meta.story({
  args: {
    ariaLabel: 'Propriedades do compromisso',
    onValueChange: fn(),
    options: eventOptions,
    schema: eventSchema,
    value: eventValue,
  },
  name: 'RecordPropertiesCalendar1',
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(args.value)
    return (
      <RecordProperties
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
