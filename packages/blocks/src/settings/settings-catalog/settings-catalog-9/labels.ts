import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsCatalog9Direction, SettingsCatalog9Labels } from './types'

const directionLabels: Record<SettingsCatalog9Direction, string> = {
  expense: 'Expense',
  income: 'Revenue',
}

export const defaultSettingsCatalog9Labels: SettingsCatalog9Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the categories',
  loading: 'Loading categories',
  actions: (name) => `Actions for ${name}`,
  addSubcategory: 'Add subcategory',
  archive: 'Archive',
  archived: 'Archived',
  description: 'How entries are classified: fees, court costs, expenses.',
  direction: (direction) => directionLabels[direction],
  edit: 'Edit',
  emptyDescription: 'Create a category to classify revenue and expenses.',
  emptyTitle: 'No categories yet',
  entries: (count) => `${count} ${count === 1 ? 'entry' : 'entries'}`,
  newCategory: 'New category',
  restore: 'Restore',
  subcategoryOf: (parent) => `Subcategory of ${parent}`,
  title: 'Categories',
}
