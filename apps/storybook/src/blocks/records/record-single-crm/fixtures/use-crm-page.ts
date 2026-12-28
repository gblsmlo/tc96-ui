import { useQuery, useQueryClient } from '@tanstack/react-query'
import type { RecordSingleNotesValue } from '@tc96/blocks/records/shared/record-single/types'
import type { PageArgs } from '../../shared/record-single/record-single-story.tsx'
import { useRecordActivity } from '../../shared/record-single/use-record-activity.ts'
import {
  type CrmPage,
  type CrmPageChange,
  crmPagePath,
} from './crm-page-api.ts'

const ask = async (
  input: string,
  method = 'GET',
  body?: unknown,
): Promise<CrmPage> => {
  const response = await fetch(input, {
    body: body === undefined ? undefined : JSON.stringify(body),
    headers: { 'Content-Type': 'application/json' },
    method,
  })
  if (!response.ok) throw new Error(`${input}: ${response.status}`)
  return response.json()
}

type CrmPageArgs = PageArgs & { readonly notes?: RecordSingleNotesValue }

/** A page of the CRM over its endpoints: each change shows before the answer, and the answer is what stays. */
export function useCrmPage(record: string, args: CrmPageArgs) {
  const path = crmPagePath(record)
  const client = useQueryClient()
  const { data, isError, isPending, refetch } = useQuery({
    queryFn: () => ask(path),
    queryKey: [path],
    refetchOnWindowFocus: false,
  })
  const keep = (page: CrmPage) => client.setQueryData([path], page)
  const send = async (method: string, resource: string, body?: unknown) =>
    keep(await ask(`${path}/${resource}`, method, body))
  const change = async (next: CrmPageChange) => {
    if (data) keep({ ...data, ...next })
    keep(await ask(path, 'PATCH', next))
  }

  const {
    daysInStage: _daysInStage,
    notes,
    summary: _summary,
    websites: _websites,
    ...page
  } = data ?? { title: args.title }

  const props = useRecordActivity(record, {
    ...args,
    ...page,
    error: args.error || isError,
    onAttentionAction: (id, action) => {
      args.onAttentionAction?.(id, action)
      if (action === 'complete') void send('DELETE', `attention/${id}`)
    },
    onGroupsChange: (groups, details) => {
      args.onGroupsChange?.(groups, details)
      void change({ groups })
    },
    onPropertiesChange: (properties, details) => {
      args.onPropertiesChange?.(properties, details)
      void change({ properties })
    },
    onRetry: () => {
      args.onRetry?.()
      void refetch()
    },
    pending: args.pending || isPending,
  })

  const written: RecordSingleNotesValue = {
    ...args.notes,
    defaultValue: notes,
    onValueChange: (value) => {
      args.notes?.onValueChange?.(value)
      void ask(path, 'PATCH', { notes: value })
    },
  }

  return { change, page: data, props: { ...props, notes: written }, send }
}
