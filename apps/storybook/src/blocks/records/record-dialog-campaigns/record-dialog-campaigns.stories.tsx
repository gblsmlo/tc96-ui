import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordDialogCampaigns1 as RecordDialogCampaigns1Block,
  RecordDialogCampaigns2 as RecordDialogCampaigns2Block,
  RecordDialogCampaigns3 as RecordDialogCampaigns3Block,
  RecordDialogCampaigns4 as RecordDialogCampaigns4Block,
} from '@tc96/blocks/records/record-dialog'
import { fn } from 'storybook/test'
import {
  adSetChoices,
  leadFormChoices,
} from './fixtures/record-dialog-campaigns.ts'
import {
  recordDialogCampaigns1Labels,
  recordDialogCampaigns1Texts,
  recordDialogCampaigns2Labels,
  recordDialogCampaigns2Texts,
  recordDialogCampaigns3Texts,
  recordDialogCampaigns4Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-campaigns'
import { recordDialogCampaigns1Schema } from '@tc96/blocks/records/record-dialog-campaigns/record-dialog-campaigns-1'
import { withTexts } from '@tc96/core/texts'
import { recordDialogCampaigns2Schema } from '@tc96/blocks/records/record-dialog-campaigns/record-dialog-campaigns-2'
import { recordDialogCampaigns3Schema } from '@tc96/blocks/records/record-dialog-campaigns/record-dialog-campaigns-3'
import { recordDialogCampaigns4Schema } from '@tc96/blocks/records/record-dialog-campaigns/record-dialog-campaigns-4'

const dialogArgs = {
  locale: 'pt-BR',
  onCreate: fn(),
  onOpenChange: fn(),
  open: true,
  today: '2026-11-18',
}

const campaignTrail = ['Campanhas', 'Revisão de consignado – Meta']

const meta = {
  component: RecordDialogCampaigns1Block,
  parameters: { layout: 'padded' },
  subcomponents: {
    RecordDialogCampaigns2: RecordDialogCampaigns2Block,
    RecordDialogCampaigns3: RecordDialogCampaigns3Block,
    RecordDialogCampaigns4: RecordDialogCampaigns4Block,
  },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Dialog',
} satisfies Meta<typeof RecordDialogCampaigns1Block>

export default meta

export const RecordDialogCampaigns1: StoryObj<
  typeof RecordDialogCampaigns1Block
> = {
  args: {
    ...dialogArgs,
    defaultValues: { startAt: '2026-11-18', status: 'draft' },
    options: { destinationFormId: leadFormChoices },
    titleAncestor: 'Campanhas',
  },
  name: 'RecordDialogCampaigns1',
  render: (args) => (
    <RecordDialogCampaigns1Block
      labels={recordDialogCampaigns1Labels}
      schema={withTexts(
        recordDialogCampaigns1Schema,
        recordDialogCampaigns1Texts,
      )}
      {...args}
    />
  ),
}

export const RecordDialogCampaigns2: StoryObj<
  typeof RecordDialogCampaigns2Block
> = {
  args: {
    ...dialogArgs,
    defaultValues: { status: 'draft' },
    titleAncestor: campaignTrail,
  },
  name: 'RecordDialogCampaigns2',
  render: (args) => (
    <RecordDialogCampaigns2Block
      labels={recordDialogCampaigns2Labels}
      schema={withTexts(
        recordDialogCampaigns2Schema,
        recordDialogCampaigns2Texts,
      )}
      {...args}
    />
  ),
}

export const RecordDialogCampaigns3: StoryObj<
  typeof RecordDialogCampaigns3Block
> = {
  args: {
    ...dialogArgs,
    defaultValues: { status: 'draft' },
    options: { adSetId: adSetChoices },
    titleAncestor: campaignTrail,
  },
  name: 'RecordDialogCampaigns3',
  render: (args) => (
    <RecordDialogCampaigns3Block
      schema={withTexts(
        recordDialogCampaigns3Schema,
        recordDialogCampaigns3Texts,
      )}
      {...args}
    />
  ),
}

export const RecordDialogCampaigns4: StoryObj<
  typeof RecordDialogCampaigns4Block
> = {
  args: {
    ...dialogArgs,
    defaultValues: { status: 'active' },
    titleAncestor: campaignTrail,
  },
  name: 'RecordDialogCampaigns4',
  render: (args) => (
    <RecordDialogCampaigns4Block
      schema={withTexts(
        recordDialogCampaigns4Schema,
        recordDialogCampaigns4Texts,
      )}
      {...args}
    />
  ),
}
