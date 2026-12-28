import {
  ArchiveIcon,
  HouseIcon,
  PauseIcon,
  PencilSimpleIcon,
  PiggyBankIcon,
  PlayIcon,
} from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import {
  financeDefaultOptions,
  financeIcons,
} from '../shared/finance-appearance'
import { FinanceTitleCell } from '../shared/finance-fields'
import type { FinancePartsOptions } from '../shared/types'
import { SavingsGoalCard } from './finance-11-card'
import {
  SavingsGoalDateCell,
  SavingsGoalLeftCell,
  SavingsGoalMonthlyCell,
  SavingsGoalOwnerCell,
  SavingsGoalSavedCell,
  SavingsGoalStateCell,
} from './finance-11-cells'
import { finance11Definition } from './finance-11-definition'

export const finance11Parts = defineCollectionParts<
  typeof finance11Definition,
  FinancePartsOptions
>(finance11Definition, {
  cells: {
    title: FinanceTitleCell,
    saved: SavingsGoalSavedCell,
    left: SavingsGoalLeftCell,
    monthly: SavingsGoalMonthlyCell,
    date: SavingsGoalDateCell,
    state: SavingsGoalStateCell,
    owner: SavingsGoalOwnerCell,
  },
  records: { gallery: SavingsGoalCard },
  icons: {
    ...financeIcons,
    archive: ArchiveIcon,
    contribute: PiggyBankIcon,
    edit: PencilSimpleIcon,
    house: HouseIcon,
    pause: PauseIcon,
    resume: PlayIcon,
  },
  options: financeDefaultOptions,
})
