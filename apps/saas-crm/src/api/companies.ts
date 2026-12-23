import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import type {
  CrmContactsCompany,
  CrmContactsOption,
} from '@tc96/blocks/data/crm/crm-2'
import { request } from './http.ts'
import { type ListPage, listParams, type ListState } from './list.ts'

export interface Company extends CrmContactsCompany {
  createdAt: string
}

export interface CompanyCatalogs {
  sectors: CrmContactsOption[]
  tags: CrmContactsOption[]
}

export const companiesKey = ['companies'] as const

export const companiesQuery = (state: ListState, search: string) => {
  const query = listParams(state)
  if (search) query.set('search', search)
  const params = query.toString()
  return queryOptions({
    placeholderData: keepPreviousData,
    queryFn: () => request<ListPage<Company>>(`/api/companies?${params}`),
    queryKey: [...companiesKey, 'list', params],
  })
}

export const companyCatalogsQuery = queryOptions({
  queryFn: () => request<CompanyCatalogs>('/api/companies/catalogs'),
  queryKey: [...companiesKey, 'catalogs'],
  staleTime: Number.POSITIVE_INFINITY,
})
