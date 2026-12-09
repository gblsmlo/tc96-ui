import type { DataCollectionLoadingAnatomy } from './data-collection'

export type DataCollectionSkeletonCell = 'avatar' | 'badge' | 'text' | 'title'

export type DataCollectionSkeletonColumns = readonly (readonly [
  id: string,
  cell: DataCollectionSkeletonCell,
])[]

const maxListPills = 3

/** The skeleton rows of every layout, from the kind of each column: a `title` first column draws two lines, and a badge or an avatar after it makes the row as tall as a control. */
export function dataCollectionLoadingAnatomy(
  cells: DataCollectionSkeletonColumns,
): DataCollectionLoadingAnatomy {
  const lines = cells[0]?.[1] === 'title' ? 2 : 1
  const rest = cells.slice(1)
  const controls = rest.filter(
    ([, cell]) => cell === 'badge' || cell === 'avatar',
  )
  return {
    list: { lines, pills: Math.min(controls.length, maxListPills) },
    table: { cell: controls.length > 0 ? 'control' : 'text', lines },
  }
}

/** The skeleton rows of the table layout, from the columns the table shows now: `kinds` names the cell of each column by id, and a column with no kind (selection, state, actions) draws no cell kind of its own. */
export function dataCollectionTableLoadingAnatomy(
  table: { getVisibleLeafColumns: () => readonly { id: string }[] },
  kinds: Readonly<Record<string, DataCollectionSkeletonCell>>,
): DataCollectionLoadingAnatomy {
  const cells = table.getVisibleLeafColumns().flatMap(({ id }) => {
    const kind = kinds[id]
    return kind ? [[id, kind] as const] : []
  })
  return { table: dataCollectionLoadingAnatomy(cells).table }
}
