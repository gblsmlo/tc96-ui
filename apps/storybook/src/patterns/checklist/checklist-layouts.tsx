import {
  Checklist,
  type ChecklistBaseProps,
  ChecklistGroup,
  type ChecklistGroupProps,
  type ChecklistItem,
  type ChecklistProps,
} from '@tc96/patterns'
import {
  propertyLabels,
  viewSettingsLabels,
} from '@tc96/primitives/lib/vocabulary'
import { useState } from 'react'
import type {
  ChecklistControls,
  ChecklistGroupControls,
} from './checklist-controls.ts'
import { authorOptions, sampleItems } from './checklist-data.ts'

type ConsumerHandledProps =
  | 'items'
  | 'newItemTitle'
  | 'onCreate'
  | 'onItemAuthorChange'
  | 'onItemCompletionChange'
  | 'onItemDelete'
  | 'onItemDueDateChange'
  | 'onItemMove'
  | 'onItemRename'
  | 'onNewItemTitleChange'

interface StatefulItemsOptions {
  deletable?: boolean
  initialItems: readonly ChecklistItem[]
  visibleItems?: (items: readonly ChecklistItem[]) => readonly ChecklistItem[]
}

const moveItem = (
  items: readonly ChecklistItem[],
  id: string,
  targetIndex: number,
) => {
  const moving = items.find((item) => item.id === id)
  if (!moving) return items
  const rest = items.filter((item) => item.id !== id)
  return [...rest.slice(0, targetIndex), moving, ...rest.slice(targetIndex)]
}

const useStatefulItems = ({
  deletable = true,
  initialItems,
  visibleItems,
}: Readonly<StatefulItemsOptions>): Pick<
  ChecklistBaseProps,
  ConsumerHandledProps
> => {
  const [items, setItems] = useState(initialItems)
  const [newItemTitle, setNewItemTitle] = useState('')
  const update = (id: string, change: Partial<ChecklistItem>) =>
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, ...change } : item)),
    )

  return {
    items: visibleItems ? visibleItems(items) : items,
    newItemTitle,
    onCreate: (title, completed) => {
      setItems((current) => [
        ...current,
        { completed, id: `item-${current.length + 1}`, title },
      ])
      setNewItemTitle('')
    },
    onItemAuthorChange: (id, authorId) => update(id, { authorId }),
    onItemCompletionChange: (id, completed) => update(id, { completed }),
    onItemDelete: deletable
      ? (id) => setItems((current) => current.filter((item) => item.id !== id))
      : undefined,
    onItemDueDateChange: (id, dueDate) => update(id, { dueDate }),
    onItemMove: (id, targetIndex) =>
      setItems((current) => moveItem(current, id, targetIndex)),
    onItemRename: (id, title) => update(id, { title }),
    onNewItemTitleChange: setNewItemTitle,
  }
}

export const StatefulChecklist = ({
  deletable,
  initialItems,
  visibleItems,
  ...props
}: Readonly<
  StatefulItemsOptions & Omit<ChecklistProps, ConsumerHandledProps>
>) => (
  <Checklist
    {...props}
    {...useStatefulItems({ deletable, initialItems, visibleItems })}
  />
)

export const StatefulChecklistGroup = ({
  deletable,
  initialItems,
  visibleItems,
  ...props
}: Readonly<
  StatefulItemsOptions & Omit<ChecklistGroupProps, ConsumerHandledProps>
>) => (
  <ChecklistGroup
    {...props}
    {...useStatefulItems({ deletable, initialItems, visibleItems })}
  />
)

const openItem = () => undefined

const statusFilters = [
  {
    allLabel: 'Todas',
    id: 'status',
    label: propertyLabels.status,
    options: [
      { label: 'Abertas', value: 'open' },
      { label: 'Concluídas', value: 'done' },
    ],
  },
]

export const useStatusFilter = (label: string) => {
  const [filterValues, setFilterValues] = useState<
    NonNullable<ChecklistGroupProps['filter']>['filterValues']
  >({})
  const status = filterValues?.status ?? []
  const filter: ChecklistGroupProps['filter'] = {
    clearLabel: viewSettingsLabels.clearFilters,
    filterLabel: 'Filtros',
    filters: statusFilters,
    filterValues,
    label,
    onFilterValuesChange: setFilterValues,
  }
  const visibleItems = (items: readonly ChecklistItem[]) =>
    items.filter(
      (item) =>
        status.length === 0 ||
        status.includes(item.completed ? 'done' : 'open'),
    )
  return { filter, visibleItems }
}

export const ComposedChecklist = ({
  author,
  creating,
  deleteButton,
  density,
  dueDate,
  empty,
  feedback,
  openable,
  readOnly,
  title,
  variant,
}: Readonly<ChecklistControls>) => (
  <StatefulChecklist
    ariaLabel={title || 'Etapas'}
    authorOptions={authorOptions}
    creating={creating}
    deletable={deleteButton}
    density={density}
    feedback={
      feedback ? (
        <p className="text-muted-foreground text-sm">{feedback}</p>
      ) : undefined
    }
    initialItems={empty ? [] : sampleItems({ author, dueDate })}
    key={[author, dueDate, empty].join()}
    onItemClick={openable ? openItem : undefined}
    readOnly={readOnly}
    title={title || null}
    variant={variant}
  />
)

export const ComposedChecklistGroup = ({
  addLabel,
  author,
  creating,
  deleteButton,
  density,
  dueDate,
  empty,
  emptyState,
  feedback,
  filter,
  openable,
  readOnly,
  title,
}: Readonly<ChecklistGroupControls>) => {
  const status = useStatusFilter('Filtrar etapas')

  return (
    <StatefulChecklistGroup
      addLabel={addLabel}
      ariaLabel={title || 'Etapas'}
      authorOptions={authorOptions}
      creating={creating}
      deletable={deleteButton}
      density={density}
      emptyState={emptyState}
      filter={filter ? status.filter : undefined}
      feedback={
        feedback ? (
          <p className="text-muted-foreground text-sm">{feedback}</p>
        ) : undefined
      }
      initialItems={empty ? [] : sampleItems({ author, dueDate })}
      key={[author, dueDate, empty].join()}
      onItemClick={openable ? openItem : undefined}
      readOnly={readOnly}
      title={title || null}
      visibleItems={filter ? status.visibleItems : undefined}
    />
  )
}
