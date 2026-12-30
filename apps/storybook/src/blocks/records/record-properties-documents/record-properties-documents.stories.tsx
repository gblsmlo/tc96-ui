import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordPropertiesDocuments1 as RecordPropertiesDocuments1Block,
  recordPropertiesDocuments1Schema,
} from '@tc96/blocks/records/record-properties'
import { fn } from 'storybook/test'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import { toPtBr } from '../../../config/translate.ts'
import { documentProperties } from '../shared/record-properties-values.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { editable } from '../shared/record-properties-story.tsx'
import { recordPropertiesLabels } from '../shared/record-properties-texts.ts'

const meta = {
  argTypes: { icons: { control: false }, schema: { control: false } },
  component: RecordPropertiesDocuments1Block,
  decorators: [inRecordGroupCanvas],
  parameters: { layout: 'padded' },
  title: 'Blocks/Records/Record Properties',
} satisfies Meta<typeof RecordPropertiesDocuments1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordPropertiesDocuments1: Story = {
  args: {
    ariaLabel: 'Propriedades da nota',
    displayLabels: ptBRPropertyLabels,
    labels: recordPropertiesLabels,
    locale: 'pt-BR',
    onValueChange: fn(),
    ...documentProperties,
    schema: toPtBr(recordPropertiesDocuments1Schema),
  },
  name: 'RecordPropertiesDocuments1',
  render: editable(RecordPropertiesDocuments1Block),
}
