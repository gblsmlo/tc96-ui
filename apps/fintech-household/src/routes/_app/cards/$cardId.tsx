import { createFileRoute } from '@tanstack/react-router'
import { PageCard } from '../../../pages/page-card/page-card.tsx'
import { invoiceSearch } from '../../-search.ts'

export const Route = createFileRoute('/_app/cards/$cardId')({
  component: PageCard,
  staticData: {
    parent: { href: '/cards', label: 'Cartões' },
    title: 'Cartão',
  },
  validateSearch: invoiceSearch,
})
