import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordGroupAssociations1 as RecordGroupAssociations1Block,
  recordGroupAssociations1Schema,
} from '@tc96/blocks/records/record-group'
import { fn } from 'storybook/test'
import { toPtBr } from '../../../config/translate.ts'
import { leadAssociations } from '../shared/record-group/record-group-values.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import {
  recordGroupLabels,
  associationsTexts,
} from '../shared/record-group-texts.ts'

const meta = {
  argTypes: {
    icons: { control: false },
    schema: { control: false },
    variant: { control: 'inline-radio', options: ['card', 'plain'] },
  },
  component: RecordGroupAssociations1Block,
  decorators: [inRecordGroupCanvas],
  parameters: { layout: 'padded' },
  title: 'Blocks/Records/Record Group',
} satisfies Meta<typeof RecordGroupAssociations1Block>

export default meta

export const RecordGroupAssociations1: StoryObj<
  typeof RecordGroupAssociations1Block
> = {
  args: {
    labels: recordGroupLabels,
    locale: 'pt-BR',
    onAdd: fn(),
    onItemOpen: fn(),
    schema: toPtBr(recordGroupAssociations1Schema, associationsTexts),
    value: leadAssociations,
    variant: 'card',
  },
  name: 'RecordGroupAssociations1',
}
