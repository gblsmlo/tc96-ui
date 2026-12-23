import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checklist } from '@tc96/patterns'
import { fn } from 'storybook/test'
import { ChecklistCanvas, checklistArgs } from './checklist-fixtures.tsx'
import { checklistPtBr } from '../../vocabulary/pt-br/patterns/checklist.ts'

const meta = {
  title: 'Patterns/Checklist/Variants',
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

/** When a parent, such as a card or a panel, already frames the list. */
export const Plain: Story = { args: { variant: 'plain' } }
