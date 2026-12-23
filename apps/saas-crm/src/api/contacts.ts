import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import type {
  CrmContactsOption,
  CrmContactsPerson,
} from '@tc96/blocks/data/crm/crm-1'
import { request, send } from './http.ts'
import { type ListPage, listParams, type ListState } from './list.ts'

export interface Contact extends CrmContactsPerson {
  company: string | null
  createdAt: string
  ownerId: string | null
}

export interface ContactCatalogs {
  owners: CrmContactsOption[]
  tags: CrmContactsOption[]
}

export type ContactValues = Partial<
  Pick<Contact, 'company' | 'email' | 'ownerId' | 'phone' | 'tagIds'>
>

export const contactsKey = ['contacts'] as const

export const contactsQuery = (state: ListState, search: string) => {
  const query = listParams(state)
  if (search) query.set('search', search)
  const params = query.toString()
  return queryOptions({
    placeholderData: keepPreviousData,
    queryFn: () => request<ListPage<Contact>>(`/api/contacts?${params}`),
    queryKey: [...contactsKey, 'list', params],
  })
}

export const contactQuery = (id: string) =>
  queryOptions({
    queryFn: () => request<Contact>(`/api/contacts/${id}`),
    queryKey: [...contactsKey, 'record', id],
  })

export const contactCatalogsQuery = queryOptions({
  queryFn: () => request<ContactCatalogs>('/api/contacts/catalogs'),
  queryKey: [...contactsKey, 'catalogs'],
  staleTime: Number.POSITIVE_INFINITY,
})

export const changeContact = (id: string, values: ContactValues) =>
  send<Contact>('PATCH', `/api/contacts/${id}`, values)
