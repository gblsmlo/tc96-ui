import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checklist } from '@tc96/patterns'
import { fn } from 'storybook/test'
import { ChecklistCanvas, checklistArgs } from './checklist-fixtures.tsx'
import { checklistPtBr } from '../../vocabulary/pt-br/patterns/checklist.ts'

const meta = {
  title: 'Patterns/Checklist/Sizes',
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

export const Small: Story = { args: { density: 'sm' } }
