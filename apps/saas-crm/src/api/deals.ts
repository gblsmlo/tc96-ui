import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import type {
  CrmLead,
  CrmLeadsOption,
  CrmLeadsPerson,
  CrmLeadsStage,
} from '@tc96/blocks/data/crm/crm-3'
import { request, send } from './http.ts'
import { type ListPage, listParams, type ListState } from './list.ts'

export interface DealCatalogs {
  owners: CrmLeadsPerson[]
  stages: CrmLeadsStage[]
  tags: CrmLeadsOption[]
}

export type NewDeal = Pick<
  CrmLead,
  'nextAction' | 'origin' | 'ownerId' | 'stageId' | 'title'
>

export interface DealChange {
  id: string
  values: Partial<Pick<CrmLead, 'origin' | 'ownerId' | 'stageId'>>
}

export const dealsKey = ['deals'] as const

export const dealsQuery = (state: ListState) => {
  const params = listParams(state).toString()
  return queryOptions({
    placeholderData: keepPreviousData,
    queryFn: () => request<ListPage<CrmLead>>(`/api/deals?${params}`),
    queryKey: [...dealsKey, 'list', params],
  })
}

export const dealCatalogsQuery = queryOptions({
  queryFn: () => request<DealCatalogs>('/api/deals/catalogs'),
  queryKey: [...dealsKey, 'catalogs'],
  staleTime: Number.POSITIVE_INFINITY,
})

export const createDeal = (deal: NewDeal) =>
  send<CrmLead>('POST', '/api/deals', deal)

export const changeDeal = ({ id, values }: DealChange) =>
  send<CrmLead>('PATCH', `/api/deals/${id}`, values)
