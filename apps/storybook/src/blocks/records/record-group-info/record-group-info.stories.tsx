import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordGroupInfo1 as RecordGroupInfo1Block,
  recordGroupInfo1Schema,
} from '@tc96/blocks/records/record-group'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import {
  infoValue,
  owners,
} from '../shared/record-group/record-group-values.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { withTexts } from '@tc96/core/texts'
import { recordGroupInfo1Texts } from '@tc96/locales/pt-BR/blocks/records/record-group-info'

const meta = {
  argTypes: {
    icons: { control: false },
    schema: { control: false },
    variant: { control: 'inline-radio', options: ['card', 'plain'] },
  },
  component: RecordGroupInfo1Block,
  decorators: [inRecordGroupCanvas],
  parameters: { layout: 'padded' },
  title: 'Blocks/Records/Record Group',
} satisfies Meta<typeof RecordGroupInfo1Block>

export default meta

export const RecordGroupInfo1: StoryObj<typeof RecordGroupInfo1Block> = {
  args: {
    displayLabels: ptBRPropertyLabels,
    locale: 'pt-BR',
    options: { createdBy: owners },
    schema: withTexts(recordGroupInfo1Schema, recordGroupInfo1Texts),
    timeZone: 'America/Sao_Paulo',
    value: infoValue,
    variant: 'card',
  },
  name: 'RecordGroupInfo1',
}
