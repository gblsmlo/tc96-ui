/** Texts of the toolbar of a collection and of the parts that sit in it. */
export interface CollectionToolbarTexts {
  add: string
  all: string
  clearFilters: string
  createView: string
  deleteView: string
  display: string
  duplicateView: string
  noViews: string
  renameView: string
  reset: string
  savePreference: string
  search: string
  searchViews: string
  searchViewsPlaceholder: string
  selectView: string
  showAllFields: string
  /** Accessible name of the bar. */
  toolbar: string
  updateView: string
  /** Accessible name of the options button of a view, with `{label}`. */
  viewOptions: string
}

export const defaultCollectionToolbarTexts: CollectionToolbarTexts = {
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
