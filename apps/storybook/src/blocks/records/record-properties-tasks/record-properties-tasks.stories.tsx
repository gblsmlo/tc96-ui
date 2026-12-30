import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPropertiesTasks1 as RecordPropertiesTasks1Block } from '@tc96/blocks/records/record-properties'
import { fn } from 'storybook/test'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import { task } from '../record-single-tasks/fixtures/record-single-tasks-1.ts'
import { recordSingleTasks1SchemasPtBr } from '../record-single-tasks/fixtures/record-single-tasks-1-texts.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { editable } from '../shared/record-properties-story.tsx'
import { recordPropertiesLabels } from '../shared/record-properties-texts.ts'

const meta = {
  argTypes: { icons: { control: false }, schema: { control: false } },
  component: RecordPropertiesTasks1Block,
  decorators: [inRecordGroupCanvas],
  parameters: { layout: 'padded' },
  title: 'Blocks/Records/Record Properties',
} satisfies Meta<typeof RecordPropertiesTasks1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordPropertiesTasks1: Story = {
  args: {
    ariaLabel: 'Propriedades da tarefa',
    displayLabels: ptBRPropertyLabels,
    labels: recordPropertiesLabels,
    locale: 'pt-BR',
    onValueChange: fn(),
    options: task.propertyOptions,
    schema: recordSingleTasks1SchemasPtBr.properties,
    value: task.properties,
  },
  name: 'RecordPropertiesTasks1',
  render: editable(RecordPropertiesTasks1Block),
}
