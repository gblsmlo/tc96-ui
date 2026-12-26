import {
  ArrowSquareOutIcon,
  BroadcastIcon,
  CopyIcon,
  DownloadSimpleIcon,
  PauseIcon,
  PulseIcon,
  TargetIcon,
} from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { createCampaignFormat } from '../shared/campaigns-format'
import type { CampaignPartsOptions } from '../shared/types'
import { campaigns2Definition } from './campaigns-2-definition'
import {
  MetaCampaignBudgetCell,
  MetaCampaignCard,
  MetaCampaignCostPerResultCell,
  MetaCampaignDestinationCell,
  MetaCampaignImpressionsCell,
  MetaCampaignNameCell,
  MetaCampaignNewBuyersCell,
  MetaCampaignObjectiveCell,
  MetaCampaignPlatformsCell,
  MetaCampaignReachCell,
  MetaCampaignResultsCell,
  MetaCampaignRoasCell,
  MetaCampaignSpendCell,
  MetaCampaignStatusCell,
} from './campaigns-cells'

export const campaigns2Parts = defineCollectionParts<
  typeof campaigns2Definition,
  CampaignPartsOptions
>(campaigns2Definition, {
  cells: {
    name: MetaCampaignNameCell,
    status: MetaCampaignStatusCell,
    objective: MetaCampaignObjectiveCell,
    budget: MetaCampaignBudgetCell,
    platforms: MetaCampaignPlatformsCell,
    destination: MetaCampaignDestinationCell,
    spend: MetaCampaignSpendCell,
    impressions: MetaCampaignImpressionsCell,
    reach: MetaCampaignReachCell,
    results: MetaCampaignResultsCell,
    costPerResult: MetaCampaignCostPerResultCell,
    roas: MetaCampaignRoasCell,
    newBuyers: MetaCampaignNewBuyersCell,
  },
  icons: {
    duplicate: CopyIcon,
    export: DownloadSimpleIcon,
    objective: TargetIcon,
    open: ArrowSquareOutIcon,
    pause: PauseIcon,
    platform: BroadcastIcon,
    status: PulseIcon,
  },
  records: { kanban: MetaCampaignCard },
  options: { format: createCampaignFormat('BRL', 'en-US') },
})
