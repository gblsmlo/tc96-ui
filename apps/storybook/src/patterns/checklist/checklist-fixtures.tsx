import type { Decorator } from '@storybook/react-vite'
import type { ChecklistItem, ChecklistProps } from '@tc96/patterns'

export const authorOptions = [
  { fallback: 'GM', label: 'Gabriel Melo', value: 'gabriel' },
  { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
]

const dueDateFromToday = (dayOffset: number) => {
  const now = new Date()
  return new Date(
    Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate() + dayOffset,
      12,
    ),
  ).toISOString()
}

export const checklistItems: ChecklistItem[] = [
  {
    authorId: 'gabriel',
    completed: false,
    dueDate: dueDateFromToday(-1),
    id: 'first',
    title: 'Primeira etapa',
  },
  {
    authorId: 'ana',
    completed: true,
    dueDate: dueDateFromToday(0),
    id: 'second',
    title: 'Segunda etapa',
  },
  {
    authorId: 'ana',
    completed: false,
    dueDate: dueDateFromToday(1),
    id: 'third',
    title: 'Terceira etapa',
  },
]

export const bareItems: ChecklistItem[] = [
  { completed: false, id: 'first', title: 'Primeira etapa' },
  { completed: true, id: 'second', title: 'Segunda etapa' },
]

export const checklistArgs = {
  ariaLabel: 'Etapas',
  authorOptions,
  items: checklistItems,
  newItemTitle: '',
  title: 'Etapas',
}

export const addItem = (
  items: readonly ChecklistItem[],
  title: string,
  completed: boolean,
): ChecklistItem[] => [...items, { completed, id: crypto.randomUUID(), title }]

export const updateItem = (
  items: readonly ChecklistItem[],
  id: string,
  changes: Partial<ChecklistItem>,
) => items.map((item) => (item.id === id ? { ...item, ...changes } : item))

export const removeItem = (items: readonly ChecklistItem[], id: string) =>
  items.filter((item) => item.id !== id)

export const moveItem = (
  items: readonly ChecklistItem[],
  id: string,
  targetIndex: number,
) => {
  const next = removeItem(items, id)
  next.splice(targetIndex, 0, ...items.filter((item) => item.id === id))
  return next
}

export const checklistControls = {
  include: [
    'title',
    'ariaLabel',
    'variant',
    'density',
    'readOnly',
    'creating',
    'newItemPlaceholder',
    'locale',
    'timeZone',
  ] satisfies (keyof ChecklistProps)[],
}

export const ChecklistCanvas: Decorator = (Story) => (
  <div className="mx-auto w-139 max-w-full p-8">
    <Story />
  </div>
)
