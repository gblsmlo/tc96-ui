import { RecordGroupView } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import {
  scheduleSchema,
  scheduleValue,
} from './fixtures/record-group-schedule-1.ts'

/** One part of a record as a titled group: its values, its people, its files or what is linked to it. */
const meta = preview.meta({
  component: RecordGroupView,
  decorators: [inRecordGroupCanvas],
  parameters: { controls: { include: ['variant'] }, layout: 'padded' },
  title: 'Blocks/Records/Record Group',
})

/** For when a task starts, is due and repeats, with its reminders. */
export const RecordGroupSchedule1 = meta.story({
  args: {
    onValueChange: fn(),
    schema: scheduleSchema,
    timeZone: 'America/Sao_Paulo',
    value: scheduleValue,
    variant: 'card',
  },
  name: 'RecordGroupSchedule1',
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
