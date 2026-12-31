import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordPropertiesCalendar1 as RecordPropertiesCalendar1Block,
  recordPropertiesCalendar1Schema,
} from '@tc96/blocks/records/record-properties'
import { fn } from 'storybook/test'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import { calendarProperties } from '../shared/record-properties-values.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { editable } from '../shared/record-properties-story.tsx'
import { withTexts } from '@tc96/core/texts'
import { recordPropertiesCalendar1Texts } from '@tc96/locales/pt-BR/blocks/records/record-properties-calendar'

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
    locale: 'pt-BR',
    onValueChange: fn(),
    ...calendarProperties,
    schema: withTexts(
      recordPropertiesCalendar1Schema,
      recordPropertiesCalendar1Texts,
    ),
  },
  name: 'RecordPropertiesCalendar1',
  render: editable(RecordPropertiesCalendar1Block),
}
