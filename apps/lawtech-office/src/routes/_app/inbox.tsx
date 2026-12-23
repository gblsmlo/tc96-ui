import { createFileRoute } from '@tanstack/react-router'
import { inboxQuery, inboxSummaryQuery } from '../../api/inbox.ts'
import { PageInbox } from '../../pages/page-inbox/page-inbox.tsx'
import { initialInboxState } from '../../pages/page-inbox/use-inbox.ts'

export const Route = createFileRoute('/_app/inbox')({
  component: PageInbox,
  loader: ({ context: { queryClient } }) => {
    void queryClient.prefetchQuery(inboxQuery(initialInboxState))
    void queryClient.prefetchQuery(inboxSummaryQuery)
  },
  staticData: { body: 'fill', title: 'Caixa de entrada' },
})
