import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPropertiesContacts1 as RecordPropertiesContacts1Block } from '@tc96/blocks/records/record-properties'
import { fn } from 'storybook/test'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import { person } from '../record-single-contact/fixtures/record-single-contact-1.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { editable } from '../shared/record-properties-story.tsx'
import { recordSingleContact1Schemas } from '@tc96/blocks/records/record-single-contact/record-single-contact-1'
import { withTexts } from '@tc96/core/texts'
import { recordSingleContact1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-contact'

const recordSingleContact1SchemasPtBr = withTexts(
  recordSingleContact1Schemas,
  recordSingleContact1Texts,
)

const meta = {
  argTypes: { icons: { control: false }, schema: { control: false } },
  component: RecordPropertiesContacts1Block,
  decorators: [inRecordGroupCanvas],
  parameters: { layout: 'padded' },
  title: 'Blocks/Records/Record Properties',
} satisfies Meta<typeof RecordPropertiesContacts1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordPropertiesContacts1: Story = {
  args: {
    ariaLabel: 'Propriedades do contato',
    displayLabels: ptBRPropertyLabels,
    locale: 'pt-BR',
    onValueChange: fn(),
    options: person.propertyOptions,
    schema: recordSingleContact1SchemasPtBr.properties,
    value: person.properties,
  },
  name: 'RecordPropertiesContacts1',
  render: editable(RecordPropertiesContacts1Block),
}
