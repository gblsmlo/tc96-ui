import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPropertiesLeads1 as RecordPropertiesLeads1Block } from '@tc96/blocks/records/record-properties'
import { fn } from 'storybook/test'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import { crmRecord } from '../record-single-crm/fixtures/record-single-crm-1.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { editable } from '../shared/record-properties-story.tsx'
import { recordSingleCrm1Schemas } from '@tc96/blocks/records/record-single-crm/record-single-crm-1'
import { withTexts } from '@tc96/core/texts'
import { recordSingleCrm1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-crm'
import { inReais } from '../../../config/in-reais.ts'

const recordSingleCrm1SchemasPtBr = inReais(
  withTexts(recordSingleCrm1Schemas, recordSingleCrm1Texts),
)

const meta = {
  argTypes: { icons: { control: false }, schema: { control: false } },
  component: RecordPropertiesLeads1Block,
  decorators: [inRecordGroupCanvas],
  parameters: { layout: 'padded' },
  title: 'Blocks/Records/Record Properties',
} satisfies Meta<typeof RecordPropertiesLeads1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordPropertiesLeads1: Story = {
  args: {
    ariaLabel: 'Propriedades do lead',
    displayLabels: ptBRPropertyLabels,
    locale: 'pt-BR',
    onValueChange: fn(),
    options: crmRecord.propertyOptions,
    schema: recordSingleCrm1SchemasPtBr.properties,
    value: crmRecord.properties,
  },
  name: 'RecordPropertiesLeads1',
  render: editable(RecordPropertiesLeads1Block),
}
