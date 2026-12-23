import { createFileRoute } from '@tanstack/react-router'
import { PageClosing } from '../../pages/page-closing/page-closing.tsx'
import { monthSearch } from '../-search.ts'

export const Route = createFileRoute('/_app/closing')({
  component: PageClosing,
  staticData: { title: 'Fechamento do mês' },
  validateSearch: monthSearch,
})
