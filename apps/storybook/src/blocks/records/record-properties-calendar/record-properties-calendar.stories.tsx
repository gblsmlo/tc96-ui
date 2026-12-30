import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordPropertiesCalendar1 as RecordPropertiesCalendar1Block,
  recordPropertiesCalendar1Schema,
} from '@tc96/blocks/records/record-properties'
import { fn } from 'storybook/test'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import { toPtBr } from '../../../config/translate.ts'
import { calendarProperties } from '../shared/record-properties-values.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { editable } from '../shared/record-properties-story.tsx'
import { recordPropertiesLabels } from '../shared/record-properties-texts.ts'

const meta = {
  argTypes: { icons: { control: false }, schema: { control: false } },
  component: RecordPropertiesCalendar1Block,
  decorators: [inRecordGroupCanvas],
  parameters: { layout: 'padded' },
  title: 'Blocks/Records/Record Properties',
} satisfies Meta<typeof RecordPropertiesCalendar1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordPropertiesCalendar1: Story = {
  args: {
    ariaLabel: 'Propriedades do compromisso',
    displayLabels: ptBRPropertyLabels,
    labels: recordPropertiesLabels,
    locale: 'pt-BR',
    onValueChange: fn(),
    ...calendarProperties,
    schema: toPtBr(recordPropertiesCalendar1Schema),
  },
  name: 'RecordPropertiesCalendar1',
  render: editable(RecordPropertiesCalendar1Block),
}
