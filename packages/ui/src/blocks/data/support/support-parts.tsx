'use client'

import {
  CheckIcon,
  FunnelSimpleIcon,
  StackIcon,
  UserPlusIcon,
} from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/ui/patterns/collection/parts'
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
import { supportRulesDefinition } from './support-rules-definition'
import {
  SupportPriorityCell,
  SupportQueueCell,
  SupportRequesterCell,
  SupportSlaCell,
  SupportStatusCell,
  SupportTicketCell,
  SupportTicketsExport,
  SupportTicketsSearch,
} from './support-tickets-cells'
import { supportTicketsDefinition } from './support-tickets-definition'
import type {
  SupportRulesPartsOptions,
  SupportTicketsPartsOptions,
} from './types'

export const supportTicketsParts = defineCollectionParts<
  typeof supportTicketsDefinition,
  SupportTicketsPartsOptions
>(supportTicketsDefinition, {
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
    toolbarStart: SupportTicketsSearch,
  },
})

export const supportRulesParts = defineCollectionParts<
  typeof supportRulesDefinition,
  SupportRulesPartsOptions
>(supportRulesDefinition, {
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
