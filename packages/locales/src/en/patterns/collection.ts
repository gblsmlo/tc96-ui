import type { PatternTexts } from '@tc96/patterns/locale/types'

export const collectionToolbar: PatternTexts['collectionToolbar'] = {
  add: 'Add',
  all: 'All',
  clearFilters: 'Clear filters',
  createView: 'Create view',
  deleteView: 'Delete',
  display: 'Display',
  duplicateView: 'Duplicate',
  noViews: 'No views found',
  renameView: 'Rename',
  reset: 'Reset',
  savePreference: 'Save preference',
  search: 'Search',
  searchViews: 'Search views',
  searchViewsPlaceholder: 'Search views...',
  selectView: 'Select view',
  showAllFields: 'Show all fields',
  toolbar: 'Collection controls',
  updateView: 'Update view',
  viewOptions: 'Options for {label}',
}

export const layouts: PatternTexts['layouts'] = {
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

export const drag: PatternTexts['drag'] = {
  canceled: 'Move canceled. The item is back in its place.',
  dropped: 'Item dropped.',
  instructions:
    'To pick up a draggable item, press the space bar. While dragging, use the arrow keys to move the item in a given direction. Press space again to drop the item in its new position, or press escape to cancel.',
  pickedUp: 'Item picked up.',
  roleDescription: 'draggable',
}
