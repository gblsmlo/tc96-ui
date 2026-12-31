import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPropertiesCampaigns1 as RecordPropertiesCampaigns1Block } from '@tc96/blocks/records/record-properties'
import { fn } from 'storybook/test'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import { campaign } from '../record-single-campaign/fixtures/record-single-campaign-1.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import { editable } from '../shared/record-properties-story.tsx'
import { recordSingleCampaign1Schemas } from '@tc96/blocks/records/record-single-campaign/record-single-campaign-1'
import { withTexts } from '@tc96/core/texts'
import { recordSingleCampaign1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-campaign'

const recordSingleCampaign1SchemasPtBr = withTexts(
  recordSingleCampaign1Schemas,
  recordSingleCampaign1Texts,
)

const meta = {
  argTypes: { icons: { control: false }, schema: { control: false } },
  component: RecordPropertiesCampaigns1Block,
  decorators: [inRecordGroupCanvas],
  parameters: { layout: 'padded' },
  title: 'Blocks/Records/Record Properties',
} satisfies Meta<typeof RecordPropertiesCampaigns1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordPropertiesCampaigns1: Story = {
  args: {
    ariaLabel: 'Propriedades da campanha',
    displayLabels: ptBRPropertyLabels,
    locale: 'pt-BR',
    onValueChange: fn(),
    schema: recordSingleCampaign1SchemasPtBr.properties,
    value: campaign.properties,
  },
  name: 'RecordPropertiesCampaigns1',
  render: editable(RecordPropertiesCampaigns1Block),
}
