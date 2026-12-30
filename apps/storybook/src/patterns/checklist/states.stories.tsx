import { Checklist } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import {
  addItem,
  authorOptions,
  ChecklistCanvas,
  checklistControls,
  checklistItems,
  moveItem,
  removeItem,
  updateItem,
} from './checklist-fixtures.tsx'
import { checklistLabels } from './fixtures/checklist-texts.ts'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  title: 'Patterns/Checklist/States',
  component: Checklist,
  decorators: [ChecklistCanvas],
  tags: ['!autodocs'],
  args: {
    ariaLabel: 'Etapas',
    authorOptions,
    items: checklistItems,
    labels: checklistLabels,
    newItemTitle: '',
    title: 'Etapas',
    onCreate: fn(),
    onItemAuthorChange: fn(),
    onItemCompletionChange: fn(),
    onItemDelete: fn(),
    onItemDueDateChange: fn(),
    onItemMove: fn(),
    onItemRename: fn(),
    onNewItemTitleChange: fn(),
  },
  parameters: { controls: checklistControls },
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
      <Checklist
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

/** The user can read the items and their progress, but cannot check, rename, move, delete or add any. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The user can only type the first item in the draft row. */
export const Empty = meta.story({ args: { items: [] } })
