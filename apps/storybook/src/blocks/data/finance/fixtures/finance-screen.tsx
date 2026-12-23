import {
  type CollectionState,
  initialCollectionState,
} from '@tc96/patterns/collection/core'
import { type ComponentType, type ReactNode, useMemo, useState } from 'react'

interface Edit {
  readonly field?: string
  readonly id?: string
  readonly type: string
  readonly value?: unknown
}

export interface FinanceScreenProps {
  readonly block: unknown
  readonly create?: (dialog: FinanceCreateDialog) => ReactNode
  readonly defaultState?: unknown
  readonly definition: Parameters<typeof initialCollectionState>[0]
  readonly onAction?: unknown
  readonly onStateChange?: unknown
  readonly records: unknown
  readonly [prop: string]: unknown
}

type Handler = ((...args: unknown[]) => void) | undefined

type FinanceScreenRecord = { readonly id: string }

export interface FinanceCreateDialog {
  readonly open: boolean
  readonly onOpenChange: (open: boolean) => void
  readonly change: (
    update: (
      records: readonly FinanceScreenRecord[],
    ) => readonly FinanceScreenRecord[],
  ) => void
}

export function FinanceScreen({
  block,
  create,
  defaultState,
  definition,
  onAction,
  onStateChange,
  records: initialRecords,
  ...rest
}: FinanceScreenProps) {
  const Block = block as ComponentType<Record<string, unknown>>
  const [records, setRecords] = useState(
    initialRecords as readonly FinanceScreenRecord[],
  )
  const [creating, setCreating] = useState(false)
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
    definition,
    onAction: (action: Edit) => {
      if (action.type === 'create' && create) setCreating(true)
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
  return (
    <>
      <Block {...props} />
      {create?.({
        change: setRecords,
        onOpenChange: setCreating,
        open: creating,
      })}
    </>
  )
}
