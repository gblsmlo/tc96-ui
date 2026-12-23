import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChecklistGroup } from '@tc96/patterns'
import { fn } from 'storybook/test'
import { ChecklistCanvas } from '../checklist/checklist-fixtures.tsx'
import { checklistGroupArgs } from './checklist-group-fixtures.ts'
import { checklistGroupPtBr } from '../../vocabulary/pt-br/patterns/checklist.ts'

const meta = {
  title: 'Patterns/ChecklistGroup/States',
  component: ChecklistGroup,
  decorators: [ChecklistCanvas],
  tags: ['!autodocs'],
  args: {
    ...checklistGroupPtBr,
    ...checklistGroupArgs,
    onCreate: fn(),
    onItemAuthorChange: fn(),
    onItemCompletionChange: fn(),
    onItemDelete: fn(),
    onItemDueDateChange: fn(),
    onItemMove: fn(),
    onItemRename: fn(),
    onNewItemTitleChange: fn(),
  },
} satisfies Meta<typeof ChecklistGroup>

export default meta

type Story = StoryObj<typeof meta>

/** The user can read the items, collapse the group and filter, but cannot check, rename, move, delete or add any. */
export const ReadOnly: Story = { args: { readOnly: true } }

/** The user can only type the first item in the draft row. */
export const Empty: Story = { args: { items: [] } }

/** The user sees only the add button, which opens the group with the draft focused. */
export const EmptyAsAddButton: Story = {
  args: { emptyState: 'add-button', items: [] },
}

/** The user waits while the new item is saved; the draft row takes no input. */
export const Creating: Story = {
  args: { creating: true, newItemTitle: 'Quarta etapa' },
}
