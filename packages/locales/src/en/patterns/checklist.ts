import type { PatternTexts } from '@tc96/patterns/locale/types'

export const checklist: PatternTexts['checklist'] = {
  addSteps: 'Add steps',
  author: 'Author',
  clearDueDate: 'Clear date',
  deleteItem: (title) => `Delete ${title}`,
  draftCompleted: 'Complete the new item',
  draftPlaceholder: 'Add a step',
  draftTitle: 'New item',
  dueDate: 'Due date',
  itemTitle: (title) => `Title: ${title}`,
  noAuthor: 'No author',
  noDueDate: 'No due date',
  openItem: (title) => `Open ${title}`,
  progress: (completed, total) => `${completed} of ${total} completed`,
  reorderHint: 'Drag to move it up or down',
  reorderItem: (title) => `Reorder ${title}`,
}
