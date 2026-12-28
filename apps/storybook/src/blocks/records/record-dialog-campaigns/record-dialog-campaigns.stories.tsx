import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogCampaigns1 as RecordDialogCampaigns1Block } from '@tc96/blocks/records/record-dialog-campaigns/record-dialog-campaigns-1'
import { RecordDialogCampaigns2 as RecordDialogCampaigns2Block } from '@tc96/blocks/records/record-dialog-campaigns/record-dialog-campaigns-2'
import { RecordDialogCampaigns3 as RecordDialogCampaigns3Block } from '@tc96/blocks/records/record-dialog-campaigns/record-dialog-campaigns-3'
import { RecordDialogCampaigns4 as RecordDialogCampaigns4Block } from '@tc96/blocks/records/record-dialog-campaigns/record-dialog-campaigns-4'
import { fn } from 'storybook/test'
import { recordDialogCampaigns1PtBr } from './fixtures/record-dialog-campaigns-1-texts.ts'
import { recordDialogCampaigns2PtBr } from './fixtures/record-dialog-campaigns-2-texts.ts'
import { recordDialogCampaigns3PtBr } from './fixtures/record-dialog-campaigns-3-texts.ts'
import { recordDialogCampaigns4PtBr } from './fixtures/record-dialog-campaigns-4-texts.ts'
import {
  adSetChoices,
  leadFormChoices,
} from './fixtures/record-dialog-campaigns.ts'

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
  title: 'Blocks/Records/Campaigns',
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
    <RecordDialogCampaigns1Block {...recordDialogCampaigns1PtBr} {...args} />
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
    <RecordDialogCampaigns2Block {...recordDialogCampaigns2PtBr} {...args} />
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
    <RecordDialogCampaigns3Block {...recordDialogCampaigns3PtBr} {...args} />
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
    <RecordDialogCampaigns4Block {...recordDialogCampaigns4PtBr} {...args} />
  ),
}
