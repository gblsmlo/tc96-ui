import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordGroupInfo1 as RecordGroupInfo1Block,
  recordGroupInfo1Schema,
} from '@tc96/blocks/records/record-group'
import { toPtBr } from '../../../config/translate.ts'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import {
  infoValue,
  owners,
} from '../shared/record-group/record-group-values.ts'
import { recordGroupLabels } from '../shared/record-group-texts.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'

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
    labels: recordGroupLabels,
    locale: 'pt-BR',
    options: { createdBy: owners },
    schema: toPtBr(recordGroupInfo1Schema),
    timeZone: 'America/Sao_Paulo',
    value: infoValue,
    variant: 'card',
  },
  name: 'RecordGroupInfo1',
}
