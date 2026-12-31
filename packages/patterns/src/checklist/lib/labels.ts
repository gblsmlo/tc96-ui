export { checklist as defaultChecklistLabels } from '@tc96/locales/en/patterns/checklist'
/** Texts of `Checklist` and `ChecklistGroup`. */
export interface ChecklistLabels {
  /** Button that adds the first items of a `ChecklistGroup`. */
  addSteps: string
  /** Accessible name of the author of an item. */
  author: string
  /** Button that clears a due date. */
  clearDueDate: string
  /** Accessible name of the delete button of an item. */
  deleteItem: (title: string) => string
  /** Accessible name of the checkbox of the draft row. */
  draftCompleted: string
  /** Accessible name of the input of the draft row. */
  draftTitle: string
  /** Placeholder of the draft row. */
  draftPlaceholder: string
  /** Accessible name of the due date of an item. */
  dueDate: string
  /** Accessible name of an editable item title. */
  itemTitle: (title: string) => string
  /** Text of an empty author. */
  noAuthor: string
  /** Text of an empty due date. */
  noDueDate: string
  /** Accessible name of an item title that opens the item. */
  openItem: (title: string) => string
  /** Accessible name of the progress count. */
  progress: (completed: number, total: number) => string
  /** Accessible name of the drag handle of an item. */
  reorderItem: (title: string) => string
  /** Tooltip of the drag handle. */
  reorderHint: string
}
