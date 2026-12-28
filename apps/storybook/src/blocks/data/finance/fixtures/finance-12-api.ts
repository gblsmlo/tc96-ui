import type { InvestmentHolding } from '@tc96/blocks/data/finance/finance-12'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { finance12DefinitionPtBr } from './finance-12-definition-texts.ts'
import {
  householdHoldings,
  householdInvestmentClasses,
  investmentClassesOf,
} from './finance-12-holdings.ts'

export const holdingsResource: CollectionResource<InvestmentHolding> = {
  definition: finance12DefinitionPtBr,
  fields: { return: 'returnCents', value: 'valueCents' },
  groups: { class: householdInvestmentClasses.map(({ id }) => id) },
  path: '/api/finance/holdings',
  propsOf: (_stored, found) => ({ classes: investmentClassesOf(found) }),
  records: householdHoldings,
}
