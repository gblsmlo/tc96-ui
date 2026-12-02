import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** Whether a category classifies income or expense. */
export type SettingsCatalog9Direction = 'income' | 'expense'

/** A ledger category, with optional subcategories. */
export interface SettingsCatalog9Category {
  /** Whether the category classifies income or expense. */
  direction: SettingsCatalog9Direction
  /** Count of ledger entries in the category. */
  entries: number
  /** Identifies the category in the callbacks. */
  id: string
  /** Name shown for the category. */
  name: string
  /** Categories nested under this one, shown as rows of the same group. */
  subcategories?: SettingsCatalog9Category[]
}

/** The texts of the block; every key has a pt-BR default. */
export interface SettingsCatalog9Labels extends SettingsLoadLabels {
  actions: (name: string) => string
  addSubcategory: string
  archive: string
  archived: string
  description: string
  direction: (direction: SettingsCatalog9Direction) => string
  edit: string
  emptyDescription: string
  emptyTitle: string
  entries: (count: number) => string
  newCategory: string
  restore: string
  subcategoryOf: (parent: string) => string
  title: string
}

/** Action ids that `onCategoryAction` reports. */
export type SettingsCatalog9Action =
  | 'edit'
  | 'add-subcategory'
  | 'archive'
  | 'restore'

/** Props of SettingsCatalog9. */
export interface SettingsCatalog9Props extends SettingsLoadProps {
  /**
   * Archived categories, shown in a collapsed group; the group is hidden when
   * the list is empty.
   */
  archivedCategories?: SettingsCatalog9Category[]
  /**
   * The active categories, top level first. An empty list shows the empty
   * state.
   */
  categories: SettingsCatalog9Category[]
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the pt-BR texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsCatalog9Labels>
  /** Called with the id of the category and the action picked in its row menu. */
  onCategoryAction?: (
    categoryId: string,
    action: SettingsCatalog9Action,
  ) => void
  /**
   * Called when the create button is clicked. Without it the button is not
   * rendered.
   */
  onCreate?: () => void
}
