import { createFileRoute } from '@tanstack/react-router'
import { matterCatalogsQuery, mattersQuery } from '../../api/matters.ts'
import { PageMatters } from '../../pages/page-matters/page-matters.tsx'
import { initialMattersState } from '../../pages/page-matters/use-matters.ts'

export const Route = createFileRoute('/_app/matters')({
  component: PageMatters,
  loader: ({ context: { queryClient } }) => {
    void queryClient.prefetchQuery(mattersQuery(initialMattersState))
    void queryClient.prefetchQuery(matterCatalogsQuery)
  },
  staticData: { body: 'fill', title: 'Processos' },
})
