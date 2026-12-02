import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  createRecordGroupLead1Catalog,
  RecordGroupLead1,
} from '@tc96/ui/blocks/application/record-group/lead/record-group-lead-1'
import { fn } from 'storybook/test'
import { shellDecorators } from '../../fixtures/shell.tsx'
import {
  initialStage,
  stageCatalogLabels,
  stageLabels,
  stageLink,
} from '../../fixtures/stage.ts'

const meta = {
  args: {
    catalog: createRecordGroupLead1Catalog(stageCatalogLabels),
    labels: stageLabels,
    link: stageLink,
    onRecordChange: fn(),
    record: initialStage,
  },
  component: RecordGroupLead1,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Group/Lead/RecordGroupLead1',
} satisfies Meta<typeof RecordGroupLead1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordGroupLead1',
}
