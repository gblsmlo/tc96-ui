import { RecordPreviewView } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  recordGroupOptions,
  recordValue,
  taskPreviewSchema,
} from '../shared/record-previews.ts'

/** The quick view of a row in a sheet at the side: the groups of the record, edited without leaving the list. */
const meta = preview.meta({
  component: RecordPreviewView,
  parameters: {
    controls: { include: ['status', 'variant'] },
    layout: 'centered',
  },
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(args.value)
    return (
      <RecordPreviewView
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
  title: 'Blocks/Data/Tasks',
})

/** For a record that fits in one column, with its groups stacked. */
export const RecordPreview1 = meta.story({
  args: {
    description: 'Recurso ordinário contra a sentença da 2ª Vara do Trabalho.',
    groups: recordGroupOptions,
    onExpand: fn(),
    onOpenChange: fn(),
    onValueChange: fn(),
    open: true,
    schema: taskPreviewSchema,
    timeZone: 'America/Sao_Paulo',
    title: 'Protocolar recurso ordinário',
    value: recordValue,
  },
  name: 'RecordPreview1',
})
