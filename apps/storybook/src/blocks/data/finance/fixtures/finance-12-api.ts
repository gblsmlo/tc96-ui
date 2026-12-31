import type { InvestmentHolding } from '@tc96/blocks/data/finance/finance-12'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import {
  householdHoldings,
  householdInvestmentClasses,
  investmentClassesOf,
} from './finance-12-holdings.ts'
import { finance12Definition } from '@tc96/blocks/data/finance/finance-12'
import { withTexts } from '@tc96/core/texts'
import { finance12Texts } from '@tc96/locales/pt-BR/blocks/data/finance'

export const holdingsResource: CollectionResource<InvestmentHolding> = {
  definition: withTexts(finance12Definition, finance12Texts),
  fields: { return: 'returnCents', value: 'valueCents' },
  groups: { class: householdInvestmentClasses.map(({ id }) => id) },
  path: '/api/finance/holdings',
  propsOf: (_stored, found) => ({ classes: investmentClassesOf(found) }),
  records: householdHoldings,
}
