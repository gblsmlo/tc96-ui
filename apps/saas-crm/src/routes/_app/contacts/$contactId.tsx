import { createFileRoute } from '@tanstack/react-router'
import { contactCatalogsQuery, contactQuery } from '../../../api/contacts.ts'
import { PageContact } from '../../../pages/page-contact/page-contact.tsx'

export const Route = createFileRoute('/_app/contacts/$contactId')({
  component: PageContact,
  loader: ({ context: { queryClient }, params: { contactId } }) => {
    void queryClient.prefetchQuery(contactQuery(contactId))
    void queryClient.prefetchQuery(contactCatalogsQuery)
  },
  staticData: {
    body: 'scroll',
    parent: { href: '/contacts', label: 'Contatos' },
    title: 'Contato',
  },
})
