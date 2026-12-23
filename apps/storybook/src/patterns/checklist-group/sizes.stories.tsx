import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChecklistGroup } from '@tc96/patterns'
import { fn } from 'storybook/test'
import { ChecklistCanvas } from '../checklist/checklist-fixtures.tsx'
import { checklistGroupArgs } from './checklist-group-fixtures.ts'
import { checklistGroupPtBr } from '../../vocabulary/pt-br/patterns/checklist.ts'

const meta = {
  title: 'Patterns/ChecklistGroup/Sizes',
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

export const Small: Story = { args: { density: 'sm' } }
