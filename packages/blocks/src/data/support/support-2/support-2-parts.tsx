'use client'

import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import {
  SupportConditionCell,
  SupportEffectCell,
  SupportEnabledCell,
  SupportMatchesCell,
  SupportRankCell,
  SupportRuleCell,
  SupportRulesResetOrder,
  SupportScopeCell,
} from './support-2-cells'
import { support2Definition } from './support-2-definition'
import type { SupportRulesPartsOptions } from './types'

export const support2Parts = defineCollectionParts<
  typeof support2Definition,
  SupportRulesPartsOptions
>(support2Definition, {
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
