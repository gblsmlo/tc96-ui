import { RecordProperties } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import {
  entryIcons,
  entryOptions,
  entrySchema,
  entryValue,
} from './fixtures/record-properties-finance-1.ts'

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

/** For the properties of a finance entry, where a property with no value stays hidden. */
export const RecordPropertiesFinance1 = meta.story({
  args: {
    ariaLabel: 'Propriedades do lançamento',
    icons: entryIcons,
    onValueChange: fn(),
    options: entryOptions,
    schema: entrySchema,
    value: entryValue,
  },
  name: 'RecordPropertiesFinance1',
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
