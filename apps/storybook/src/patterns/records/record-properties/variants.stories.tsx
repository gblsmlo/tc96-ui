import { RecordProperties } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  recordPropertiesControls,
  RecordPropertiesCanvas,
  taskDisplayLabels,
  taskPropertiesLabels,
  taskPropertiesOptions,
  taskPropertiesSchema,
  taskPropertiesValue,
} from './fixtures/task-properties.tsx'

const meta = preview.meta({
  args: {
    ariaLabel: 'Propriedades da tarefa',
    displayLabels: taskDisplayLabels,
    labels: taskPropertiesLabels,
    onValueChange: fn(),
    options: taskPropertiesOptions,
    schema: taskPropertiesSchema,
    value: taskPropertiesValue,
  },
  component: RecordProperties,
  decorators: [RecordPropertiesCanvas],
  parameters: { controls: recordPropertiesControls, layout: 'centered' },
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
  tags: ['!autodocs'],
  title: 'Patterns/RecordProperties/Variants',
})

/** For values the reader compares by color, such as a status and a priority. */
export const Badge = meta.story({ args: { variant: 'badge' } })
