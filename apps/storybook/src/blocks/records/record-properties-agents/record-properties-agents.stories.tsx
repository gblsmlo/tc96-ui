import { RecordProperties } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import {
  agentIcons,
  agentOptions,
  agentSchema,
  agentValue,
} from './fixtures/record-properties-agents-1.ts'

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

/** For the properties of an AI agent, with a state the person reads and cannot change. */
export const RecordPropertiesAgents1 = meta.story({
  args: {
    ariaLabel: 'Propriedades do agente',
    icons: agentIcons,
    onValueChange: fn(),
    options: agentOptions,
    schema: agentSchema,
    value: agentValue,
  },
  name: 'RecordPropertiesAgents1',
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
