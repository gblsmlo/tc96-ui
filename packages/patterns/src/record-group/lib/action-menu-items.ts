import type {
  RecordGroupActionMenuItem,
  RecordGroupActionMenuProps,
} from '../core'

/** The commands of a row in the order of its menu: the destructive ones last, after a separator. */
export function rowActionMenuItems(
  actions: readonly RecordGroupActionMenuItem[],
): RecordGroupActionMenuProps['items'] {
  const safe = actions.filter((action) => !action.destructive)
  const destructive = actions.filter((action) => action.destructive)
  return safe.length > 0 && destructive.length > 0
    ? [...safe, { type: 'separator' }, ...destructive]
    : actions
}
