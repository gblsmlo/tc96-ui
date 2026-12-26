'use client'

import {
  CheckIcon,
  FunnelSimpleIcon,
  StackIcon,
  UserPlusIcon,
} from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { DataCollectionSearch } from '../../shared/collection/data-collection-search'
import {
  SupportPriorityCell,
  SupportQueueCell,
  SupportRequesterCell,
  SupportSlaCell,
  SupportStatusCell,
  SupportTicketCell,
  SupportTicketsExport,
} from './support-1-cells'
import { support1Definition } from './support-1-definition'
import type { SupportTicketsPartsOptions } from './types'

export const support1Parts = defineCollectionParts<
  typeof support1Definition,
  SupportTicketsPartsOptions
>(support1Definition, {
  cells: {
    ticket: SupportTicketCell,
    requester: SupportRequesterCell,
    queue: SupportQueueCell,
    priority: SupportPriorityCell,
    sla: SupportSlaCell,
    status: SupportStatusCell,
  },
  icons: {
    assignOwner: UserPlusIcon,
    queue: StackIcon,
    status: FunnelSimpleIcon,
    updateStatus: CheckIcon,
  },
  options: {},
  slots: {
    toolbarEnd: SupportTicketsExport,
    toolbarStart: DataCollectionSearch,
  },
})
