import { createFileRoute } from '@tanstack/react-router'
import { contactCatalogsQuery, contactsQuery } from '../../../api/contacts.ts'
import { PageContacts } from '../../../pages/page-contacts/page-contacts.tsx'
import { initialContactsState } from '../../../pages/page-contacts/use-contacts.ts'

export const Route = createFileRoute('/_app/contacts/')({
  component: PageContacts,
  loader: ({ context: { queryClient } }) => {
    void queryClient.prefetchQuery(contactsQuery(initialContactsState, ''))
    void queryClient.prefetchQuery(contactCatalogsQuery)
  },
  staticData: { body: 'fill', title: 'Contatos' },
})
