import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordGroupProperties1 as RecordGroupProperties1Block,
  type RecordGroupProperties1Props,
  recordGroupProperties1Schema,
} from '@tc96/blocks/records/record-group'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import {
  owners,
  propertiesValue,
} from '../shared/record-group/record-group-values.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { withTexts } from '@tc96/core/texts'
import { recordGroupProperties1Texts } from '@tc96/locales/pt-BR/blocks/records/record-group-properties'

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
    locale: 'pt-BR',
    onValueChange: fn(),
    options: { owner: owners },
    schema: withTexts(
      recordGroupProperties1Schema,
      recordGroupProperties1Texts,
    ),
    value: propertiesValue,
    variant: 'card',
  },
  name: 'RecordGroupProperties1',
  render: (args) => <Properties {...(args as RecordGroupProperties1Props)} />,
}
