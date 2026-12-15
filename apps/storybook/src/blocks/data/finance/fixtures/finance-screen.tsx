import {
  type CollectionState,
  initialCollectionState,
} from '@tc96/patterns/collection/core'
import { type ComponentType, useMemo, useState } from 'react'

interface Edit {
  readonly field?: string
  readonly id?: string
  readonly type: string
  readonly value?: unknown
}

export interface FinanceScreenProps {
  readonly block: unknown
  readonly defaultState?: unknown
  readonly definition: Parameters<typeof initialCollectionState>[0]
  readonly onAction?: unknown
  readonly onStateChange?: unknown
  readonly records: unknown
  readonly [prop: string]: unknown
}

type Handler = ((...args: unknown[]) => void) | undefined

export function FinanceScreen({
  block,
  defaultState,
  definition,
  onAction,
  onStateChange,
  records: initialRecords,
  ...rest
}: FinanceScreenProps) {
  const Block = block as ComponentType<Record<string, unknown>>
  const [records, setRecords] = useState(
    initialRecords as readonly { readonly id: string }[],
  )
  const [state, setState] = useState<CollectionState>(() => ({
    ...initialCollectionState(definition),
    ...(defaultState as Partial<CollectionState> | undefined),
  }))
  const { page, pageSize } = state
  const shown = useMemo(() => {
    if (pageSize === null) return records
    const start = (page - 1) * pageSize
    return records.slice(start, start + pageSize)
  }, [page, pageSize, records])
  const props = {
    ...rest,
    defaultState,
    onAction: (action: Edit) => {
      if (action.type === 'edit' && action.field && action.id) {
        const { field, id, value } = action
        setRecords((current) =>
          current.map((record) =>
            record.id === id ? { ...record, [field]: value } : record,
          ),
        )
      }
      ;(onAction as Handler)?.(action)
    },
    onStateChange: (next: CollectionState, change: unknown) => {
      setState(next)
      ;(onStateChange as Handler)?.(next, change)
    },
    pageCount:
      pageSize === null ? 1 : Math.max(1, Math.ceil(records.length / pageSize)),
    records: shown,
    total: records.length,
  }
  return <Block {...props} />
}
