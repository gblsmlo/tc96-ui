export const checklistVariantNames = ['card', 'plain'] as const
export type ChecklistContractVariant = (typeof checklistVariantNames)[number]

export interface ChecklistContractItem {
  completed: boolean
  id: string
  title: string
}

export interface ChecklistContractProps {
  ariaLabel: string
  creating?: boolean
  newItemPlaceholder?: string
  newItemTitle: string
  onCreate: (title: string, completed: boolean) => void
  onItemCompletionChange: (id: string, completed: boolean) => void
  onNewItemTitleChange: (title: string) => void
  readOnly?: boolean
  variant?: ChecklistContractVariant
}
