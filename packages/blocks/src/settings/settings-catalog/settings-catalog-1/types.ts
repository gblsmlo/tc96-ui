import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** A tag of the workspace, with optional subtags. */
export interface SettingsCatalog1Tag {
  /** Class that paints the tag swatch. */
  colorClassName: string
  /** Identifies the tag in the callbacks. */
  id: string
  /** Count of leads carrying the tag. */
  leads: number
  /** Name shown for the tag. */
  name: string
  /** Tags nested under this one, shown as rows of the same group. */
  subtags?: SettingsCatalog1Tag[]
  /** Count of tasks carrying the tag. */
  tasks: number
}

/** The texts of the block; every key has an English default. */
export interface SettingsCatalog1Labels extends SettingsLoadLabels {
  actions: (name: string) => string
  addSubtag: string
  delete: string
  description: string
  edit: string
  emptyDescription: string
  emptyTitle: string
  newTag: string
  usage: (leads: number, tasks: number) => string
  title: string
}

/** Action ids that `onTagAction` reports. */
export type SettingsCatalog1Action = 'edit' | 'add-subtag' | 'delete'

/** Props of SettingsCatalog1. */
export interface SettingsCatalog1Props extends SettingsLoadProps {
  /**
   * Whether the row menu of a top-level tag offers to add a subtag. Pass `false`
   * when the tags of the app have one level only.
   */
  canAddSubtag?: boolean
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsCatalog1Labels>
  /**
   * Called when the create button is clicked. Without it the button is not
   * rendered.
   */
  onCreate?: () => void
  /** Called with the id of the tag and the action picked in its row menu. */
  onTagAction?: (tagId: string, action: SettingsCatalog1Action) => void
  /** The tags to list, top level first. An empty list shows the empty state. */
  tags: SettingsCatalog1Tag[]
}
