import { PulseIcon } from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import {
  CampaignNameCell,
  CampaignConversionsCell,
  CampaignCpaCell,
  CampaignNewBuyersCell,
  CampaignRoasCell,
  CampaignSpendCell,
  CampaignStatusCell,
  CampaignTrendCell,
} from './campaigns-cells'
import { campaigns1Definition } from './campaigns-1-definition'
import { createCampaignFormat } from './campaigns-format'
import { DataCollectionSearch } from '../../shared/collection/data-collection-search'
import { CampaignExportButton } from './campaigns-slots'
import type { CampaignPartsOptions } from './types'

export const campaigns1Parts = defineCollectionParts<
  typeof campaigns1Definition,
  CampaignPartsOptions
>(campaigns1Definition, {
  cells: {
    campaign: CampaignNameCell,
    status: CampaignStatusCell,
    spend: CampaignSpendCell,
    conversions: CampaignConversionsCell,
    trend: CampaignTrendCell,
    cpa: CampaignCpaCell,
    roas: CampaignRoasCell,
    newBuyers: CampaignNewBuyersCell,
  },
  icons: { status: PulseIcon },
  slots: {
    toolbarEnd: CampaignExportButton,
    toolbarStart: DataCollectionSearch,
  },
  options: { format: createCampaignFormat('BRL', 'en-US') },
})
