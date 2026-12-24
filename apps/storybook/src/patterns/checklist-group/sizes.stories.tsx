import { ChecklistGroup } from '@tc96/patterns'
import { fn } from 'storybook/test'
import { ChecklistCanvas } from '../checklist/checklist-fixtures.tsx'
import { checklistGroupArgs } from './checklist-group-fixtures.tsx'
import { checklistGroupPtBr } from '../../vocabulary/pt-br/patterns/checklist.ts'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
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
})

export const Small = meta.story({ args: { density: 'sm' } })
