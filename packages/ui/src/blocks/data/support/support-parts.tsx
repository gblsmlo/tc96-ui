'use client'

import {
  CheckIcon,
  FunnelSimpleIcon,
  StackIcon,
  UserPlusIcon,
} from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/ui/patterns/collection-view/parts'
import {
  SupportConditionCell,
  SupportEffectCell,
  SupportEnabledCell,
  SupportMatchesCell,
  SupportRankCell,
  SupportRuleCell,
  SupportRulesResetOrder,
  SupportScopeCell,
} from './support-rules-cells'
import { supportRulesView } from './support-rules-view'
import {
  SupportPriorityCell,
  SupportQueueCell,
  SupportRequesterCell,
  SupportSlaCell,
  SupportStatusCell,
  SupportTicketCell,
  SupportTicketsExport,
  SupportTicketsPagination,
  SupportTicketsSearch,
} from './support-tickets-cells'
import { supportTicketsView } from './support-tickets-view'
import type {
  SupportRulesPartsOptions,
  SupportTicketsPartsOptions,
} from './types'

export const supportTicketsParts = defineCollectionParts<
  typeof supportTicketsView,
  SupportTicketsPartsOptions
>(supportTicketsView, {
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
    footer: SupportTicketsPagination,
    toolbarEnd: SupportTicketsExport,
    toolbarStart: SupportTicketsSearch,
  },
})

export const supportRulesParts = defineCollectionParts<
  typeof supportRulesView,
  SupportRulesPartsOptions
>(supportRulesView, {
  cells: {
    rank: SupportRankCell,
    rule: SupportRuleCell,
    scope: SupportScopeCell,
    condition: SupportConditionCell,
    effect: SupportEffectCell,
    matches: SupportMatchesCell,
    enabled: SupportEnabledCell,
  },
  options: {},
  slots: { toolbarEnd: SupportRulesResetOrder },
})

export const supportParts = {
  rules: supportRulesParts,
  tickets: supportTicketsParts,
} as const
