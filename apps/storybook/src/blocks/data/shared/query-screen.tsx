import {
  type CollectionState,
  initialCollectionState,
} from '@tc96/patterns/collection/core'
import { type ComponentType, useState } from 'react'

interface ScreenRecord {
  readonly id: string
}

interface ScreenAction {
  readonly action?: string
  readonly event?: string
  readonly field?: string
  readonly id?: string
  readonly ids?: readonly string[]
  readonly payload?: unknown
  readonly type: string
  readonly value?: unknown
}

export interface QueryScreenProps<TRecord extends ScreenRecord> {
  readonly block: unknown
  readonly definition: Parameters<typeof initialCollectionState>[0]
  /** Whether a record passes one filter of the state. */
  readonly matches: (record: TRecord, filter: string, value: unknown) => boolean
  readonly onAction?: unknown
  readonly onStateChange?: unknown
  /** The record after an action that names it, or the same record. */
  readonly reduce?: (record: TRecord, action: ScreenAction) => TRecord
  readonly records: readonly TRecord[]
  /** The value each sort of the definition compares. */
  readonly sortValue: (record: TRecord, sort: string) => number | string
  readonly [prop: string]: unknown
}

type Handler = ((...args: unknown[]) => void) | undefined

const isSet = (value: unknown) =>
  value !== null &&
  value !== undefined &&
  !(Array.isArray(value) && value.length === 0)

/** Filters, sorts, pages and changes the records of a data block as a server would. */
export function QueryScreen<TRecord extends ScreenRecord>({
  block,
  definition,
  matches,
  onAction,
  onStateChange,
  records: initialRecords,
  reduce,
  sortValue,
  ...rest
}: QueryScreenProps<TRecord>) {
  const Block = block as ComponentType<Record<string, unknown>>
  const [records, setRecords] = useState(initialRecords)
  const [state, setState] = useState<CollectionState>(() =>
    initialCollectionState(definition),
  )
  const { filters, page, pageSize, sort } = state
  const found = records.filter((record) =>
    Object.entries(filters).every(
      ([filter, value]) => !isSet(value) || matches(record, filter, value),
    ),
  )
  const sorted = sort
    ? [...found].sort((a, b) => {
        const [x, y] = [sortValue(a, sort.id), sortValue(b, sort.id)]
        const order = x < y ? -1 : Number(x > y)
        return sort.direction === 'asc' ? order : -order
      })
    : found
  const size = pageSize ?? Math.max(1, sorted.length)

  return (
    <Block
      {...rest}
      definition={definition}
      onAction={(action: ScreenAction) => {
        const { field, id, type, value } = action
        setRecords((current) =>
          current.map((record) => {
            if (type === 'edit' && field && record.id === id)
              return { ...record, [field]: value }
            return reduce?.(record, action) ?? record
          }),
        )
        ;(onAction as Handler)?.(action)
      }}
      onStateChange={(next: CollectionState, change: unknown) => {
        setState(next)
        ;(onStateChange as Handler)?.(next, change)
      }}
      pageCount={Math.max(1, Math.ceil(sorted.length / size))}
      records={sorted.slice((page - 1) * size, page * size)}
      state={state}
      total={sorted.length}
    />
  )
}

/** A filter with one or several values against the value of a record. */
export const includesValue = (value: unknown, own: string | null) =>
  Array.isArray(value) ? value.includes(own) : value === own
