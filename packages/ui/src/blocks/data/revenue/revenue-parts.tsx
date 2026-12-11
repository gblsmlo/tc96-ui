'use client'

import {
  ArrowRightIcon,
  HeartbeatIcon,
  UserPlusIcon,
} from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/ui/patterns/collection-view/parts'
import { createRevenueFormat } from './revenue-format'
import {
  RevenueRegionsAccountCell,
  RevenueRegionsArrCell,
  RevenueRegionsGroupCell,
  RevenueRegionsHealthCell,
  RevenueRegionsNrrCell,
  RevenueRegionsOwnerCell,
  RevenueRegionsRenewalCell,
  RevenueRegionsSearch,
  RevenueRegionsToolbarActions,
} from './revenue-regions-cells'
import { revenueRegionsView } from './revenue-regions-view'
import {
  RevenueRenewalsAccountCell,
  RevenueRenewalsArrCell,
  RevenueRenewalsConditions,
  RevenueRenewalsHealthCell,
  RevenueRenewalsRenewalCell,
  RevenueRenewalsRiskCell,
  RevenueRenewalsStageCell,
} from './revenue-renewals-cells'
import { revenueRenewalsView } from './revenue-renewals-view'
import type {
  RevenueRegionsPartsOptions,
  RevenueRenewalsPartsOptions,
} from './types'

const format = createRevenueFormat('BRL', 'pt-BR')

export const revenueRenewalsParts = defineCollectionParts<
  typeof revenueRenewalsView,
  RevenueRenewalsPartsOptions
>(revenueRenewalsView, {
  cells: {
    account: RevenueRenewalsAccountCell,
    renewal: RevenueRenewalsRenewalCell,
    arr: RevenueRenewalsArrCell,
    health: RevenueRenewalsHealthCell,
    stage: RevenueRenewalsStageCell,
    risk: RevenueRenewalsRiskCell,
  },
  icons: { assignOwner: UserPlusIcon, moveStage: ArrowRightIcon },
  options: { format, owners: [] },
  slots: { beforeRecords: RevenueRenewalsConditions },
})

export const revenueRegionsParts = defineCollectionParts<
  typeof revenueRegionsView,
  RevenueRegionsPartsOptions
>(revenueRegionsView, {
  cells: {
    account: RevenueRegionsAccountCell,
    owner: RevenueRegionsOwnerCell,
    health: RevenueRegionsHealthCell,
    arr: RevenueRegionsArrCell,
    nrr: RevenueRegionsNrrCell,
    renewal: RevenueRegionsRenewalCell,
  },
  icons: { health: HeartbeatIcon },
  options: { collapsible: false, exportable: false, format, regions: [] },
  slots: {
    tableGroup: RevenueRegionsGroupCell,
    toolbarEnd: RevenueRegionsToolbarActions,
    toolbarStart: RevenueRegionsSearch,
  },
})

export const revenueParts = {
  regions: revenueRegionsParts,
  renewals: revenueRenewalsParts,
} as const
