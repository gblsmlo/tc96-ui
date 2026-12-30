import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordGroupFiles1 as RecordGroupFiles1Block,
  recordGroupFiles1Schema,
} from '@tc96/blocks/records/record-group'
import { fn } from 'storybook/test'
import { toPtBr } from '../../../config/translate.ts'
import { personDocuments } from '../shared/record-group/record-group-values.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { recordGroupLabels } from '../shared/record-group-texts.ts'

const meta = {
  argTypes: {
    icons: { control: false },
    schema: { control: false },
    variant: { control: 'inline-radio', options: ['card', 'plain'] },
  },
  component: RecordGroupFiles1Block,
  decorators: [inRecordGroupCanvas],
  parameters: { layout: 'padded' },
  title: 'Blocks/Records/Record Group',
} satisfies Meta<typeof RecordGroupFiles1Block>

export default meta

export const RecordGroupFiles1: StoryObj<typeof RecordGroupFiles1Block> = {
  args: {
    labels: recordGroupLabels,
    locale: 'pt-BR',
    onAdd: fn(),
    onItemOpen: fn(),
    schema: toPtBr(recordGroupFiles1Schema),
    value: personDocuments,
    variant: 'card',
  },
  name: 'RecordGroupFiles1',
}
