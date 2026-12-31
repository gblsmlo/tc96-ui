import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordGroupContact1 as RecordGroupContact1Block,
  recordGroupContact1Schema,
} from '@tc96/blocks/records/record-group'
import { fn } from 'storybook/test'
import { mainContact } from '../shared/record-group/record-group-values.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { withTexts } from '@tc96/core/texts'
import { recordGroupContact1Texts } from '@tc96/locales/pt-BR/blocks/records/record-group-contact'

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
    locale: 'pt-BR',
    onAdd: fn(),
    onItemOpen: fn(),
    schema: withTexts(recordGroupContact1Schema, recordGroupContact1Texts),
    value: mainContact,
    variant: 'card',
  },
  name: 'RecordGroupContact1',
}
