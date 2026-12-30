import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordGroupContact1 as RecordGroupContact1Block,
  recordGroupContact1Schema,
} from '@tc96/blocks/records/record-group'
import { fn } from 'storybook/test'
import { toPtBr } from '../../../config/translate.ts'
import { mainContact } from '../shared/record-group/record-group-values.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { recordGroupLabels } from '../shared/record-group-texts.ts'

const meta = {
  argTypes: {
    icons: { control: false },
    schema: { control: false },
    variant: { control: 'inline-radio', options: ['card', 'plain'] },
  },
  component: RecordGroupContact1Block,
  decorators: [inRecordGroupCanvas],
  parameters: { layout: 'padded' },
  title: 'Blocks/Records/Record Group',
} satisfies Meta<typeof RecordGroupContact1Block>

export default meta

export const RecordGroupContact1: StoryObj<typeof RecordGroupContact1Block> = {
  args: {
    labels: recordGroupLabels,
    locale: 'pt-BR',
    onAdd: fn(),
    onItemOpen: fn(),
    schema: toPtBr(recordGroupContact1Schema),
    value: mainContact,
    variant: 'card',
  },
  name: 'RecordGroupContact1',
}
