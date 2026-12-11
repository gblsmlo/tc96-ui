import type {
  CollectionViewActionIds,
  CollectionViewActionInput,
  CollectionViewInput,
  CollectionViewRecordOf,
} from '../types/definition'
import { isAllowedBy } from './is-allowed-by'

export interface CollectionViewRowAction<D> {
  readonly id: CollectionViewActionIds<D>
  readonly label: string
  readonly icon: string | undefined
  readonly tone: 'destructive' | undefined
  readonly added: boolean
}

function drawnOnRow(action: CollectionViewActionInput): boolean {
  const onRow =
    typeof action.on === 'string'
      ? action.on === 'row'
      : action.on.includes('row')
  return onRow && action.choices === undefined
}

export function collectionViewHasRowActions(
  definition: CollectionViewInput,
): boolean {
  return Object.values(definition.actions ?? {}).some(drawnOnRow)
}

export function resolveCollectionViewRowActions<
  const D extends CollectionViewInput,
>(
  definition: D,
  record: CollectionViewRecordOf<D>,
): readonly CollectionViewRowAction<D>[] {
  const input: CollectionViewInput = definition
  const added = (input as { __added?: { actions?: readonly string[] } }).__added
    ?.actions
  return Object.entries(input.actions ?? {})
    .filter(
      ([, action]) =>
        drawnOnRow(action) && isAllowedBy(action.when, record as object),
    )
    .map(([id, action]) => ({
      id,
      label: input.labels.actions?.[id] ?? id,
      icon: action.icon,
      tone: action.tone,
      added: added?.includes(id) ?? false,
    })) as unknown as readonly CollectionViewRowAction<D>[]
}
