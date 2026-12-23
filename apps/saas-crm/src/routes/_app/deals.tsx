import { createFileRoute } from '@tanstack/react-router'
import { dealCatalogsQuery, dealsQuery } from '../../api/deals.ts'
import { PageDeals } from '../../pages/page-deals/page-deals.tsx'
import { initialDealsState } from '../../pages/page-deals/use-deals.ts'

export const Route = createFileRoute('/_app/deals')({
  component: PageDeals,
  loader: ({ context: { queryClient } }) => {
    void queryClient.prefetchQuery(dealsQuery(initialDealsState))
    void queryClient.prefetchQuery(dealCatalogsQuery)
  },
  staticData: { body: 'fill', title: 'Negócios' },
})
