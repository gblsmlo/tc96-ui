import { createContext, type ReactNode, useContext } from 'react'
import type {
  CollectionDefinition,
  CollectionRecordOf,
} from '../types/definition'
import type { CollectionCell, CollectionCellProps } from '../types/parts'

export interface CollectionCellContextValue<
  D extends CollectionDefinition,
  TOptions,
> {
  readonly cellProps: Omit<CollectionCellProps<D, TOptions>, 'marks' | 'record'>
  readonly cells: Readonly<
    Record<string, CollectionCell<D, TOptions> | undefined>
  >
  readonly marksOf: (record: CollectionRecordOf<D> & object) => ReactNode
  readonly rowMenuOf:
    ((record: CollectionRecordOf<D> & object) => ReactNode) | undefined
}

export const CollectionCellContext = createContext<unknown>(null)

export function useCollectionCellContext<
  D extends CollectionDefinition,
  TOptions,
>(): CollectionCellContextValue<D, TOptions> {
  const value = useContext(CollectionCellContext)
  if (value === null) {
    throw new Error('A collection column renders only inside a Collection.')
  }
  return value as CollectionCellContextValue<D, TOptions>
}
