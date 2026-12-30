/** Texts the list, table and grid layouts share. */
export interface CollectionLayoutTexts {
  addItem: (group: string) => string
  collapseGroup: (group: string) => string
  columns: string
  expandGroup: (group: string) => string
  noValue: string
  openRecord: string
  resizeColumn: (column: string) => string
  selectAll: string
  selectRecord: string
}

export const defaultCollectionLayoutTexts: CollectionLayoutTexts = {
  addItem: (group) => `Add item to ${group}`,
  collapseGroup: (group) => `Collapse ${group}`,
  columns: 'Columns',
  expandGroup: (group) => `Expand ${group}`,
  noValue: 'No value',
  openRecord: 'Open record',
  resizeColumn: (column) => `Resize column ${column}`,
  selectAll: 'Select all records',
  selectRecord: 'Select record',
}

/** Texts a screen reader hears while an item is dragged. */
export interface DragTexts {
  canceled: string
  dropped: string
  instructions: string
  pickedUp: string
  /** What the drag handle is, read after its name. */
  roleDescription: string
}

export const defaultDragTexts: DragTexts = {
  canceled: 'Move canceled. The item is back in its place.',
  dropped: 'Item dropped.',
  instructions:
    'To pick up a draggable item, press the space bar. While dragging, use the arrow keys to move the item in a given direction. Press space again to drop the item in its new position, or press escape to cancel.',
  pickedUp: 'Item picked up.',
  roleDescription: 'draggable',
}
