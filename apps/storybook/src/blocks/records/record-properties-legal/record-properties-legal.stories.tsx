import { RecordProperties } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import {
  lawsuitOptions,
  lawsuitSchema,
  lawsuitValue,
} from './fixtures/record-properties-legal-1.ts'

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

/** For the properties of a lawsuit, with its parties, its phase and its contract. */
export const RecordPropertiesLegal1 = meta.story({
  args: {
    ariaLabel: 'Propriedades do processo',
    onValueChange: fn(),
    options: lawsuitOptions,
    schema: lawsuitSchema,
    value: lawsuitValue,
  },
  name: 'RecordPropertiesLegal1',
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
