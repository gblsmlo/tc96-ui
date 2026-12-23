import { createFileRoute } from '@tanstack/react-router'
import { PageCards } from '../../../pages/page-cards/page-cards.tsx'

export const Route = createFileRoute('/_app/cards/')({
  component: PageCards,
  staticData: { title: 'Cartões' },
})
