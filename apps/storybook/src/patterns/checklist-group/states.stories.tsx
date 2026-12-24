import { ChecklistGroup } from '@tc96/patterns'
import { fn } from 'storybook/test'
import { ChecklistCanvas } from '../checklist/checklist-fixtures.tsx'
import { checklistGroupArgs } from './checklist-group-fixtures.tsx'
import { checklistGroupPtBr } from '../../vocabulary/pt-br/patterns/checklist.ts'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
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
})

/** The user can read the items, collapse the group and filter, but cannot check, rename, move, delete or add any. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The user can only type the first item in the draft row. */
export const Empty = meta.story({ args: { items: [] } })
