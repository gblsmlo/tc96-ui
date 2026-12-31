import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordGroupFiles1 as RecordGroupFiles1Block,
  recordGroupFiles1Schema,
} from '@tc96/blocks/records/record-group'
import { fn } from 'storybook/test'
import { personDocuments } from '../shared/record-group/record-group-values.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { withTexts } from '@tc96/core/texts'
import { recordGroupFiles1Texts } from '@tc96/locales/pt-BR/blocks/records/record-group-files'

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
    locale: 'pt-BR',
    onAdd: fn(),
    onItemOpen: fn(),
    schema: withTexts(recordGroupFiles1Schema, recordGroupFiles1Texts),
    value: personDocuments,
    variant: 'card',
  },
  name: 'RecordGroupFiles1',
}
