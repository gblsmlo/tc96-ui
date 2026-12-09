type ColumnWithMeta = { columnDef: { meta?: unknown } }

type WidthMeta = { fit?: boolean; skeletonClassName?: string }

const metaOf = (column: ColumnWithMeta) =>
  column.columnDef.meta as WidthMeta | undefined

export function columnFitClass(column: ColumnWithMeta): string | undefined {
  return metaOf(column)?.fit ? 'w-px' : undefined
}

export function columnSkeletonClass(
  column: ColumnWithMeta,
): string | undefined {
  return metaOf(column)?.skeletonClassName
}
