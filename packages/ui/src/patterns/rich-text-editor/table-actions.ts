import {
  deleteColumn,
  deleteRow,
  deleteTable,
  getTableAbove,
  insertTableColumn,
  insertTableRow,
  setTableColSize,
} from '@platejs/table'
import type { Path, SlateEditor, TElement } from 'platejs'

/** Smallest column width, in px, that `setTableColumnWidth` allows. */
export const MIN_TABLE_COLUMN_WIDTH = 48

/** Tells whether the selection is inside a table. */
export function isInTable(editor: SlateEditor): boolean {
  return getTableAbove(editor) !== undefined
}

/** Inserts a row after or before the selected one. Defaults to `after`. */
export function addTableRow(
  editor: SlateEditor,
  position: 'after' | 'before' = 'after',
): void {
  insertTableRow(editor, { before: position === 'before' })
}

/** Inserts a column after or before the selected one. Defaults to `after`. */
export function addTableColumn(
  editor: SlateEditor,
  position: 'after' | 'before' = 'after',
): void {
  insertTableColumn(editor, { before: position === 'before' })
}

/** Deletes the selected row. */
export function removeTableRow(editor: SlateEditor): void {
  deleteRow(editor)
}

/** Deletes the selected column. */
export function removeTableColumn(editor: SlateEditor): void {
  deleteColumn(editor)
}

/** Deletes the whole table that holds the selection. */
export function removeTable(editor: SlateEditor): void {
  deleteTable(editor)
}

/** Tells whether every cell of the first row is a header cell. */
export function hasTableHeaderRow(editor: SlateEditor): boolean {
  const table = getTableAbove(editor)
  const firstRow = table && (table[0].children[0] as TElement | undefined)
  return (
    firstRow?.children.every((cell) => (cell as TElement).type === 'th') ??
    false
  )
}

/** Turns the first row into header cells, or back into regular cells when it already is one. */
export function toggleTableHeaderRow(editor: SlateEditor): void {
  const table = getTableAbove(editor)
  if (!table) return
  const [node, path] = table
  const firstRow = node.children[0] as TElement | undefined
  if (!firstRow) return
  const next = hasTableHeaderRow(editor) ? 'td' : 'th'
  editor.tf.withoutNormalizing(() => {
    firstRow.children.forEach((_, index) => {
      editor.tf.setNodes({ type: next }, { at: [...path, 0, index] })
    })
  })
}

/**
 * Sets a column width in px, rounded and never below `MIN_TABLE_COLUMN_WIDTH`.
 *
 * @param at Path of the table node.
 * @param colIndex Zero-based index of the column.
 */
export function setTableColumnWidth(
  editor: SlateEditor,
  at: Path,
  colIndex: number,
  width: number,
): void {
  setTableColSize(
    editor,
    { colIndex, width: Math.max(MIN_TABLE_COLUMN_WIDTH, Math.round(width)) },
    { at },
  )
}
