import { createFileRoute } from '@tanstack/react-router'
import { PageBudget } from '../../pages/page-budget/page-budget.tsx'
import { monthSearch } from '../-search.ts'

export const Route = createFileRoute('/_app/budget')({
  component: PageBudget,
  staticData: { title: 'Orçamento' },
  validateSearch: monthSearch,
})
