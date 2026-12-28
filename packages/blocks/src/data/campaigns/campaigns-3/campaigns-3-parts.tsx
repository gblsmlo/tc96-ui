import {
  ArchiveIcon,
  ArrowSquareOutIcon,
  DownloadSimpleIcon,
  MegaphoneIcon,
  PauseIcon,
  PulseIcon,
  TargetIcon,
} from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { createCampaignFormat } from '../shared/campaigns-format'
import type { CampaignPartsOptions } from '../shared/types'
import { campaigns3Definition } from './campaigns-3-definition'
import {
  MarketingCampaignBudgetCell,
  MarketingCampaignCard,
  MarketingCampaignContractsCell,
  MarketingCampaignLeadsCell,
  MarketingCampaignNameCell,
  MarketingCampaignObjectiveCell,
  MarketingCampaignPeriodCell,
  MarketingCampaignPlatformCell,
  MarketingCampaignStatusCell,
} from './campaigns-cells'

export const campaigns3Parts = defineCollectionParts<
  typeof campaigns3Definition,
  CampaignPartsOptions
>(campaigns3Definition, {
  cells: {
    campaign: MarketingCampaignNameCell,
    platform: MarketingCampaignPlatformCell,
    objective: MarketingCampaignObjectiveCell,
    status: MarketingCampaignStatusCell,
    period: MarketingCampaignPeriodCell,
    budget: MarketingCampaignBudgetCell,
    leads: MarketingCampaignLeadsCell,
    contracts: MarketingCampaignContractsCell,
  },
  icons: {
    archive: ArchiveIcon,
    export: DownloadSimpleIcon,
    objective: TargetIcon,
    open: ArrowSquareOutIcon,
    pause: PauseIcon,
    platform: MegaphoneIcon,
    status: PulseIcon,
  },
  records: { kanban: MarketingCampaignCard },
  options: { format: createCampaignFormat('BRL', 'en-US') },
})
