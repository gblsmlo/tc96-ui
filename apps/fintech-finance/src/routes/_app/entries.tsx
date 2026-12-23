import { createFileRoute } from '@tanstack/react-router'
import {
  entriesQuery,
  entryCatalogsQuery,
  entrySummaryQuery,
} from '../../api/entries.ts'
import { PageEntries } from '../../pages/page-entries/page-entries.tsx'
import { initialEntriesState } from '../../pages/page-entries/use-entries.ts'

export const Route = createFileRoute('/_app/entries')({
  component: PageEntries,
  loader: ({ context: { queryClient } }) => {
    void queryClient.prefetchQuery(entriesQuery(initialEntriesState))
    void queryClient.prefetchQuery(entrySummaryQuery)
    void queryClient.prefetchQuery(entryCatalogsQuery)
  },
  staticData: { body: 'fill', title: 'Lançamentos' },
})
