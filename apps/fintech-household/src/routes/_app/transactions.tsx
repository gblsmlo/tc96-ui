import { createFileRoute } from '@tanstack/react-router'
import { PageTransactions } from '../../pages/page-transactions/page-transactions.tsx'
import { monthSearch } from '../-search.ts'

export const Route = createFileRoute('/_app/transactions')({
  component: PageTransactions,
  staticData: { title: 'Transações' },
  validateSearch: monthSearch,
})
