import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPropertiesAgents1 as RecordPropertiesAgents1Block } from '@tc96/blocks/records/record-properties'
import { fn } from 'storybook/test'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import { supportTriage } from '../record-single-agents/fixtures/record-single-agents-1.ts'
import { recordSingleAgents1SchemasPtBr } from '../record-single-agents/fixtures/record-single-agents-1-texts.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { editable } from '../shared/record-properties-story.tsx'
import { recordPropertiesLabels } from '../shared/record-properties-texts.ts'

const meta = {
  argTypes: { icons: { control: false }, schema: { control: false } },
  component: RecordPropertiesAgents1Block,
  decorators: [inRecordGroupCanvas],
  parameters: { layout: 'padded' },
  title: 'Blocks/Records/Record Properties',
} satisfies Meta<typeof RecordPropertiesAgents1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordPropertiesAgents1: Story = {
  args: {
    ariaLabel: 'Propriedades do agente',
    displayLabels: ptBRPropertyLabels,
    labels: recordPropertiesLabels,
    locale: 'pt-BR',
    onValueChange: fn(),
    options: supportTriage.propertyOptions,
    schema: recordSingleAgents1SchemasPtBr.properties,
    value: supportTriage.properties,
  },
  name: 'RecordPropertiesAgents1',
  render: editable(RecordPropertiesAgents1Block),
}
