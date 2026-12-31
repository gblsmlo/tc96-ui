import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordGroupSchedule1 as RecordGroupSchedule1Block,
  type RecordGroupSchedule1Props,
  recordGroupSchedule1Schema,
} from '@tc96/blocks/records/record-group'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import { scheduleValue } from '../shared/record-group/record-group-values.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { withTexts } from '@tc96/core/texts'
import { recordGroupSchedule1Texts } from '@tc96/locales/pt-BR/blocks/records/record-group-schedule'

const meta = {
  argTypes: {
    icons: { control: false },
    schema: { control: false },
    variant: { control: 'inline-radio', options: ['card', 'plain'] },
  },
  component: RecordGroupSchedule1Block,
  decorators: [inRecordGroupCanvas],
  parameters: { layout: 'padded' },
  title: 'Blocks/Records/Record Group',
} satisfies Meta<typeof RecordGroupSchedule1Block>

export default meta

function Schedule(args: Readonly<RecordGroupSchedule1Props>) {
  const [value, setValue] = useState(args.value)

  return (
    <RecordGroupSchedule1Block
      {...args}
      onValueChange={(next, details) => {
        setValue(next)
        args.onValueChange?.(next, details)
      }}
      value={value}
    />
  )
}

export const RecordGroupSchedule1: StoryObj<typeof RecordGroupSchedule1Block> =
  {
    args: {
      displayLabels: ptBRPropertyLabels,
      locale: 'pt-BR',
      onValueChange: fn(),
      schema: withTexts(recordGroupSchedule1Schema, recordGroupSchedule1Texts),
      timeZone: 'America/Sao_Paulo',
      value: scheduleValue,
      variant: 'card',
    },
    name: 'RecordGroupSchedule1',
    render: (args) => <Schedule {...(args as RecordGroupSchedule1Props)} />,
  }
