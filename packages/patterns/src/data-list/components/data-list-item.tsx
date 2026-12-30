import { createContext, memo, type ReactNode, useContext, useMemo } from 'react'
import { type DataListRowTree, DataListRowTreeContext } from './data-list-row'

export interface DataListTree {
  readonly expandedIds: ReadonlySet<string>
  readonly getKey: (record: unknown) => string | number
  readonly getSubRecords: (record: unknown) => readonly unknown[] | undefined
  readonly getToggleLabel: (record: unknown, expanded: boolean) => string
  readonly setExpanded: (id: string, expanded: boolean) => void
}

export const DataListTreeContext = createContext<DataListTree | null>(null)

interface DataListItemProps<TRecord> {
  record: TRecord
  renderRecord: (record: TRecord) => ReactNode
}

const DataListRecord = memo(function DataListRecord<TRecord>({
  record,
  renderRecord,
}: DataListItemProps<TRecord>) {
  return renderRecord(record)
}) as <TRecord>(props: DataListItemProps<TRecord>) => ReactNode

function DataListTreeItem<TRecord>({
  depth,
  record,
  renderRecord,
  tree,
}: DataListItemProps<TRecord> & {
  depth: number
  tree: DataListTree
}): ReactNode {
  const subRecords = (tree.getSubRecords(record) ?? []) as readonly TRecord[]
  const id = String(tree.getKey(record))
  const expandable = subRecords.length > 0
  const expanded = expandable && tree.expandedIds.has(id)
  const label = tree.getToggleLabel(record, expanded)
  const { setExpanded } = tree
  const row = useMemo<DataListRowTree>(
    () => ({
      depth,
      expandable,
      expanded,
      label,
      onExpandedChange: (next) => setExpanded(id, next),
    }),
    [depth, expandable, expanded, id, label, setExpanded],
  )

  return (
    <>
      <DataListRowTreeContext.Provider value={row}>
        <DataListRecord record={record} renderRecord={renderRecord} />
      </DataListRowTreeContext.Provider>
      {expanded
        ? subRecords.map((subRecord) => (
            <DataListTreeItem
              depth={depth + 1}
              key={tree.getKey(subRecord)}
              record={subRecord}
              renderRecord={renderRecord}
              tree={tree}
            />
          ))
        : null}
    </>
  )
}

export function DataListItem<TRecord>({
  record,
  renderRecord,
}: DataListItemProps<TRecord>): ReactNode {
  const tree = useContext(DataListTreeContext)

  return tree === null ? (
    <DataListRecord record={record} renderRecord={renderRecord} />
  ) : (
    <DataListTreeItem
      depth={0}
      record={record}
      renderRecord={renderRecord}
      tree={tree}
    />
  )
}
