import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPropertiesLegal1 as RecordPropertiesLegal1Block } from '@tc96/blocks/records/record-properties'
import { fn } from 'storybook/test'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import { lawsuit } from '../record-single-legal/fixtures/record-single-legal-1.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { editable } from '../shared/record-properties-story.tsx'
import { recordSingleLegal1Schemas } from '@tc96/blocks/records/record-single-legal/record-single-legal-1'
import { withTexts } from '@tc96/core/texts'
import { recordSingleLegal1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-legal'
import { inReais } from '../../../config/in-reais.ts'

const recordSingleLegal1SchemasPtBr = inReais(
  withTexts(recordSingleLegal1Schemas, recordSingleLegal1Texts),
)

const meta = {
  argTypes: { icons: { control: false }, schema: { control: false } },
  component: RecordPropertiesLegal1Block,
  decorators: [inRecordGroupCanvas],
  parameters: { layout: 'padded' },
  title: 'Blocks/Records/Record Properties',
} satisfies Meta<typeof RecordPropertiesLegal1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordPropertiesLegal1: Story = {
  args: {
    ariaLabel: 'Propriedades do processo',
    displayLabels: ptBRPropertyLabels,
    locale: 'pt-BR',
    onValueChange: fn(),
    options: lawsuit.propertyOptions,
    schema: recordSingleLegal1SchemasPtBr.properties,
    value: lawsuit.properties,
  },
  name: 'RecordPropertiesLegal1',
  render: editable(RecordPropertiesLegal1Block),
}
