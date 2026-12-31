import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPropertiesFinance1 as RecordPropertiesFinance1Block } from '@tc96/blocks/records/record-properties'
import { fn } from 'storybook/test'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import { entry } from '../record-single-finance/fixtures/record-single-finance-1.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { editable } from '../shared/record-properties-story.tsx'
import { recordSingleFinance1Schemas } from '@tc96/blocks/records/record-single-finance/record-single-finance-1'
import { withTexts } from '@tc96/core/texts'
import { recordSingleFinance1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-finance'
import { inReais } from '../../../config/in-reais.ts'

const recordSingleFinance1SchemasPtBr = inReais(
  withTexts(recordSingleFinance1Schemas, recordSingleFinance1Texts),
)

const meta = {
  argTypes: { icons: { control: false }, schema: { control: false } },
  component: RecordPropertiesFinance1Block,
  decorators: [inRecordGroupCanvas],
  parameters: { layout: 'padded' },
  title: 'Blocks/Records/Record Properties',
} satisfies Meta<typeof RecordPropertiesFinance1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordPropertiesFinance1: Story = {
  args: {
    ariaLabel: 'Propriedades do lançamento',
    displayLabels: ptBRPropertyLabels,
    locale: 'pt-BR',
    onValueChange: fn(),
    options: entry.propertyOptions,
    schema: recordSingleFinance1SchemasPtBr.properties,
    value: entry.properties,
  },
  name: 'RecordPropertiesFinance1',
  render: editable(RecordPropertiesFinance1Block),
}
