'use client'

import { HeartbeatIcon } from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { createRevenueFormat } from '../shared/revenue-format'
import { DataCollectionSearch } from '../../shared/collection/data-collection-search'
import {
  RevenueRegionsAccountCell,
  RevenueRegionsArrCell,
  RevenueRegionsGroupCell,
  RevenueRegionsHealthCell,
  RevenueRegionsNrrCell,
  RevenueRegionsOwnerCell,
  RevenueRegionsRenewalCell,
  RevenueRegionsToolbarActions,
} from './revenue-2-cells'
import { revenue2Definition } from './revenue-2-definition'
import type { RevenueRegionsPartsOptions } from './types'

const format = createRevenueFormat('BRL', 'en-US')

export const revenue2Parts = defineCollectionParts<
  typeof revenue2Definition,
  RevenueRegionsPartsOptions
>(revenue2Definition, {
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
    toolbarStart: DataCollectionSearch,
  },
})
