import { RecordProperties } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import {
  projectOptions,
  projectSchema,
  projectValue,
} from './fixtures/record-properties-projects-1.ts'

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

/** For the properties of a project, with its members and its due date. */
export const RecordPropertiesProjects1 = meta.story({
  args: {
    ariaLabel: 'Propriedades do projeto',
    onValueChange: fn(),
    options: projectOptions,
    schema: projectSchema,
    value: projectValue,
  },
  name: 'RecordPropertiesProjects1',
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
