import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import type { RecordPreview1MatterSchema } from '@tc96/blocks/application/record-preview/record-preview-1'
import type {
  LegalMatter,
  LegalMatterView,
  LegalOption,
  LegalPerson,
  LegalPhase,
} from '@tc96/blocks/data/legal/legal-1'
import type { RecordPreviewValue } from '@tc96/ui/web'
import { request, send } from './http.ts'
import { type ListPage, listParams, type ListState } from './list.ts'

export interface MatterList extends ListPage<LegalMatter> {
  counts: Record<LegalMatterView, number>
}

export interface MatterOption {
  id: string
  label: string
}

export interface MatterCatalogs {
  actions: MatterOption[]
  clients: LegalOption[]
  contracts: MatterOption[]
  divisions: string[]
  people: LegalPerson[]
  phases: LegalPhase[]
  subjects: MatterOption[]
  tags: LegalOption[]
  venues: string[]
}

export type MatterFiles = Pick<
  RecordPreviewValue<RecordPreview1MatterSchema>,
  'documents' | 'fees'
>

export type NewMatter = Pick<
  LegalMatter,
  'clients' | 'kind' | 'number' | 'ownerId' | 'phaseId' | 'pole' | 'title'
>

export interface MatterChange {
  addedTagId?: string
  ids: readonly string[]
  values: Partial<
    Pick<LegalMatter, 'archived' | 'ownerId' | 'phaseId' | 'tagIds'>
  >
}

export const mattersKey = ['matters'] as const

export const mattersQuery = (state: ListState & { view: string | null }) => {
  const query = listParams(state)
  if (state.view && state.view !== 'all') query.set('view', state.view)
  const params = query.toString()
  return queryOptions({
    placeholderData: keepPreviousData,
    queryFn: () => request<MatterList>(`/api/matters?${params}`),
    queryKey: [...mattersKey, 'list', params],
  })
}

export const matterCatalogsQuery = queryOptions({
  queryFn: () => request<MatterCatalogs>('/api/matters/catalogs'),
  queryKey: [...mattersKey, 'catalogs'],
  staleTime: Number.POSITIVE_INFINITY,
})

export const matterFilesQuery = (id: string) =>
  queryOptions({
    queryFn: () => request<MatterFiles>(`/api/matters/${id}/files`),
    queryKey: [...mattersKey, 'files', id],
  })

export const createMatter = (matter: NewMatter) =>
  send<LegalMatter>('POST', '/api/matters', matter)

export const changeMatters = (change: MatterChange) =>
  send<LegalMatter[]>('PATCH', '/api/matters', change)
