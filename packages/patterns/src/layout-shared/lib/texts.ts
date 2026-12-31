export { layouts as defaultCollectionLayoutTexts } from '@tc96/locales/en/patterns/collection'
export { drag as defaultDragTexts } from '@tc96/locales/en/patterns/collection'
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

/** Texts a screen reader hears while an item is dragged. */
export interface DragTexts {
  canceled: string
  dropped: string
  instructions: string
  pickedUp: string
  /** What the drag handle is, read after its name. */
  roleDescription: string
}
