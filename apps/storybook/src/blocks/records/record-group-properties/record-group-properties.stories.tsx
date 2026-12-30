import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordGroupProperties1 as RecordGroupProperties1Block,
  type RecordGroupProperties1Props,
  recordGroupProperties1Schema,
} from '@tc96/blocks/records/record-group'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { toPtBr } from '../../../config/translate.ts'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import {
  owners,
  propertiesValue,
} from '../shared/record-group/record-group-values.ts'
import { recordGroupLabels } from '../shared/record-group-texts.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'

const meta = {
  argTypes: {
    icons: { control: false },
    schema: { control: false },
    variant: { control: 'inline-radio', options: ['card', 'plain'] },
  },
  component: RecordGroupProperties1Block,
  decorators: [inRecordGroupCanvas],
  parameters: { layout: 'padded' },
  title: 'Blocks/Records/Record Group',
} satisfies Meta<typeof RecordGroupProperties1Block>

export default meta

function Properties(args: Readonly<RecordGroupProperties1Props>) {
  const [value, setValue] = useState(args.value)

  return (
    <RecordGroupProperties1Block
      {...args}
      onValueChange={(next, details) => {
        setValue(next)
        args.onValueChange?.(next, details)
      }}
      value={value}
    />
  )
}

export const RecordGroupProperties1: StoryObj<
  typeof RecordGroupProperties1Block
> = {
  args: {
    displayLabels: ptBRPropertyLabels,
    labels: recordGroupLabels,
    locale: 'pt-BR',
    onValueChange: fn(),
    options: { owner: owners },
    schema: toPtBr(recordGroupProperties1Schema),
    value: propertiesValue,
    variant: 'card',
  },
  name: 'RecordGroupProperties1',
  render: (args) => <Properties {...(args as RecordGroupProperties1Props)} />,
}
