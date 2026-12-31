import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordPropertiesProjects1 as RecordPropertiesProjects1Block,
  recordPropertiesProjects1Schema,
} from '@tc96/blocks/records/record-properties'
import { fn } from 'storybook/test'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import { projectProperties } from '../shared/record-properties-values.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { editable } from '../shared/record-properties-story.tsx'
import { withTexts } from '@tc96/core/texts'
import { recordPropertiesProjects1Texts } from '@tc96/locales/pt-BR/blocks/records/record-properties-projects'

const meta = {
  argTypes: { icons: { control: false }, schema: { control: false } },
  component: RecordPropertiesProjects1Block,
  decorators: [inRecordGroupCanvas],
  parameters: { layout: 'padded' },
  title: 'Blocks/Records/Record Properties',
} satisfies Meta<typeof RecordPropertiesProjects1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordPropertiesProjects1: Story = {
  args: {
    ariaLabel: 'Propriedades do projeto',
    displayLabels: ptBRPropertyLabels,
    locale: 'pt-BR',
    onValueChange: fn(),
    ...projectProperties,
    schema: withTexts(
      recordPropertiesProjects1Schema,
      recordPropertiesProjects1Texts,
    ),
  },
  name: 'RecordPropertiesProjects1',
  render: editable(RecordPropertiesProjects1Block),
}
