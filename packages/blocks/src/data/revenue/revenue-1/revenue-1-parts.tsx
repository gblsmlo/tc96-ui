'use client'

import { ArrowRightIcon, UserPlusIcon } from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { createRevenueFormat } from '../shared/revenue-format'
import {
  RevenueRenewalsAccountCell,
  RevenueRenewalsArrCell,
  RevenueRenewalsConditions,
  RevenueRenewalsHealthCell,
  RevenueRenewalsRenewalCell,
  RevenueRenewalsRiskCell,
  RevenueRenewalsStageCell,
} from './revenue-1-cells'
import { revenue1Definition } from './revenue-1-definition'
import type { RevenueRenewalsPartsOptions } from './types'

const format = createRevenueFormat('BRL', 'en-US')

export const revenue1Parts = defineCollectionParts<
  typeof revenue1Definition,
  RevenueRenewalsPartsOptions
>(revenue1Definition, {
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
