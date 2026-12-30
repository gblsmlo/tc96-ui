import { ChecklistGroup } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import {
  addItem,
  authorOptions,
  ChecklistCanvas,
  checklistItems,
  moveItem,
  removeItem,
  updateItem,
} from '../checklist/checklist-fixtures.tsx'
import { checklistGroupControls } from './checklist-group-fixtures.tsx'
import { checklistLabels } from '../checklist/fixtures/checklist-texts.ts'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  title: 'Patterns/ChecklistGroup/States',
  component: ChecklistGroup,
  decorators: [ChecklistCanvas],
  tags: ['!autodocs'],
  args: {
    addLabel: 'Adicionar etapas',
    ariaLabel: 'Etapas',
    authorOptions,
    items: checklistItems,
    labels: checklistLabels,
    newItemTitle: '',
    onCreate: fn(),
    onItemAuthorChange: fn(),
    onItemCompletionChange: fn(),
    onItemDelete: fn(),
    onItemDueDateChange: fn(),
    onItemMove: fn(),
    onItemRename: fn(),
    onNewItemTitleChange: fn(),
  },
  parameters: { controls: checklistGroupControls },
  render: function Render({
    onCreate,
    onItemAuthorChange,
    onItemCompletionChange,
    onItemDelete,
    onItemDueDateChange,
    onItemMove,
    onItemRename,
    onNewItemTitleChange,
    ...args
  }) {
    const [items, setItems] = useState(args.items)
    const [newItemTitle, setNewItemTitle] = useState(args.newItemTitle)
    return (
      <ChecklistGroup
        {...args}
        items={items}
        newItemTitle={newItemTitle}
        onCreate={(title, completed) => {
          setItems((current) => addItem(current, title, completed))
          setNewItemTitle('')
          onCreate(title, completed)
        }}
        onItemAuthorChange={(id, authorId) => {
          setItems((current) => updateItem(current, id, { authorId }))
          onItemAuthorChange?.(id, authorId)
        }}
        onItemCompletionChange={(id, completed) => {
          setItems((current) => updateItem(current, id, { completed }))
          onItemCompletionChange(id, completed)
        }}
        onItemDelete={(id) => {
          setItems((current) => removeItem(current, id))
          onItemDelete?.(id)
        }}
        onItemDueDateChange={(id, dueDate) => {
          setItems((current) => updateItem(current, id, { dueDate }))
          onItemDueDateChange?.(id, dueDate)
        }}
        onItemMove={(id, targetIndex) => {
          setItems((current) => moveItem(current, id, targetIndex))
          onItemMove(id, targetIndex)
        }}
        onItemRename={(id, title) => {
          setItems((current) => updateItem(current, id, { title }))
          onItemRename(id, title)
        }}
        onNewItemTitleChange={(title) => {
          setNewItemTitle(title)
          onNewItemTitleChange(title)
        }}
      />
    )
  },
})

/** The user can read the items, collapse the group and filter, but cannot check, rename, move, delete or add any. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The user can only type the first item in the draft row. */
export const Empty = meta.story({ args: { items: [] } })
