import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordGroupAssociations1 as RecordGroupAssociations1Block,
  recordGroupAssociations1Schema,
} from '@tc96/blocks/records/record-group'
import { fn } from 'storybook/test'
import { leadAssociations } from '../shared/record-group/record-group-values.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { withTexts } from '@tc96/core/texts'
import { recordGroupAssociations1Texts } from '@tc96/locales/pt-BR/blocks/records/record-group-associations'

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
    locale: 'pt-BR',
    onAdd: fn(),
    onItemOpen: fn(),
    schema: withTexts(
      recordGroupAssociations1Schema,
      recordGroupAssociations1Texts,
    ),
    value: leadAssociations,
    variant: 'card',
  },
  name: 'RecordGroupAssociations1',
}
