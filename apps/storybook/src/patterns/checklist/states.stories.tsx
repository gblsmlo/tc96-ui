import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checklist } from '@tc96/patterns'
import { fn } from 'storybook/test'
import { ChecklistCanvas, checklistArgs } from './checklist-fixtures.tsx'
import { checklistPtBr } from '../../vocabulary/pt-br/patterns/checklist.ts'

const meta = {
  title: 'Patterns/Checklist/States',
  component: Checklist,
  decorators: [ChecklistCanvas],
  tags: ['!autodocs'],
  args: {
    ...checklistPtBr,
    ...checklistArgs,
    onCreate: fn(),
    onItemAuthorChange: fn(),
    onItemCompletionChange: fn(),
    onItemDelete: fn(),
    onItemDueDateChange: fn(),
    onItemMove: fn(),
    onItemRename: fn(),
    onNewItemTitleChange: fn(),
  },
} satisfies Meta<typeof Checklist>

export default meta

type Story = StoryObj<typeof meta>

/** The user can read the items and their progress, but cannot check, rename, move, delete or add any. */
export const ReadOnly: Story = { args: { readOnly: true } }

/** The user can only type the first item in the draft row. */
export const Empty: Story = { args: { items: [] } }

/** The user waits while the new item is saved; the draft row takes no input. */
export const Creating: Story = {
  args: { creating: true, newItemTitle: 'Quarta etapa' },
}
