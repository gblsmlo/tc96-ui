import { http, HttpResponse } from 'msw/http'
import type { Contact, ContactValues } from '../../api/contacts.ts'
import { byArchived, listPage } from '../list-page.ts'
import { tags } from '../records/contacts.ts'
import { owners } from '../records/deals.ts'
import { store } from '../store.ts'

const rules = {
  filters: { tags: (contact: Contact) => contact.tagIds },
  sorts: {
    created: (a: Contact, b: Contact) => a.createdAt.localeCompare(b.createdAt),
    name: (a: Contact, b: Contact) => a.name.localeCompare(b.name, 'pt-BR'),
  },
}

const matching = (contacts: readonly Contact[], request: Request) => {
  const search = new URL(request.url).searchParams.get('search')
  if (!search) return contacts
  const wanted = search.toLocaleLowerCase('pt-BR')
  return contacts.filter(({ email, name }) =>
    `${name} ${email ?? ''}`.toLocaleLowerCase('pt-BR').includes(wanted),
  )
}

export const contactHandlers = [
  http.get('/api/contacts', ({ request }) =>
    HttpResponse.json(
      listPage(
        matching(byArchived(store.contacts, request), request),
        request,
        rules,
      ),
    ),
  ),
  http.get('/api/contacts/catalogs', () => HttpResponse.json({ owners, tags })),
  http.get('/api/contacts/:id', ({ params }) => {
    const contact = store.contacts.find(({ id }) => id === params.id)
    return contact
      ? HttpResponse.json(contact)
      : HttpResponse.json(null, { status: 404 })
  }),
  http.patch('/api/contacts/:id', async ({ params, request }) => {
    const contact = store.contacts.find(({ id }) => id === params.id)
    if (!contact) return HttpResponse.json(null, { status: 404 })
    Object.assign(contact, (await request.json()) as ContactValues)
    return HttpResponse.json(contact)
  }),
]
