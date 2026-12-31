import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPropertiesTasks1 as RecordPropertiesTasks1Block } from '@tc96/blocks/records/record-properties'
import { fn } from 'storybook/test'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import { task } from '../record-single-task/fixtures/record-single-task-1.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { editable } from '../shared/record-properties-story.tsx'
import { recordSingleTask1Schemas } from '@tc96/blocks/records/record-single-task/record-single-task-1'
import { withTexts } from '@tc96/core/texts'
import { recordSingleTask1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-task'

const recordSingleTask1SchemasPtBr = withTexts(
  recordSingleTask1Schemas,
  recordSingleTask1Texts,
)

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
    locale: 'pt-BR',
    onValueChange: fn(),
    options: task.propertyOptions,
    schema: recordSingleTask1SchemasPtBr.properties,
    value: task.properties,
  },
  name: 'RecordPropertiesTasks1',
  render: editable(RecordPropertiesTasks1Block),
}
