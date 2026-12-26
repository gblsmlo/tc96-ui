import {
  ArrowSquareOutIcon,
  CopyIcon,
  DownloadSimpleIcon,
  MegaphoneIcon,
  PauseIcon,
  PulseIcon,
  TargetIcon,
} from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import {
  CampaignCard,
  CampaignNameCell,
  CampaignCostPerResultCell,
  CampaignCpcCell,
  CampaignCtrCell,
  CampaignImpressionsCell,
  CampaignNewBuyersCell,
  CampaignObjectiveCell,
  CampaignResultsCell,
  CampaignRoasCell,
  CampaignSpendCell,
  CampaignStatusCell,
  CampaignTrendCell,
} from './campaigns-cells'
import { campaigns1Definition } from './campaigns-1-definition'
import { createCampaignFormat } from '../shared/campaigns-format'
import type { CampaignPartsOptions } from '../shared/types'

export const campaigns1Parts = defineCollectionParts<
  typeof campaigns1Definition,
  CampaignPartsOptions
>(campaigns1Definition, {
  cells: {
    campaign: CampaignNameCell,
    status: CampaignStatusCell,
    objective: CampaignObjectiveCell,
    spend: CampaignSpendCell,
    impressions: CampaignImpressionsCell,
    ctr: CampaignCtrCell,
    cpc: CampaignCpcCell,
    results: CampaignResultsCell,
    costPerResult: CampaignCostPerResultCell,
    trend: CampaignTrendCell,
    roas: CampaignRoasCell,
    newBuyers: CampaignNewBuyersCell,
  },
  icons: {
    duplicate: CopyIcon,
    export: DownloadSimpleIcon,
    objective: TargetIcon,
    open: ArrowSquareOutIcon,
    pause: PauseIcon,
    provider: MegaphoneIcon,
    status: PulseIcon,
  },
  records: { kanban: CampaignCard },
  options: { format: createCampaignFormat('BRL', 'en-US') },
})
