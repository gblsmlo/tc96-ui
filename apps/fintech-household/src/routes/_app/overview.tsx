import { createFileRoute } from '@tanstack/react-router'
import { PageOverview } from '../../pages/page-overview/page-overview.tsx'
import { monthSearch } from '../-search.ts'

export const Route = createFileRoute('/_app/overview')({
  component: PageOverview,
  staticData: { title: 'Visão geral' },
  validateSearch: monthSearch,
})
