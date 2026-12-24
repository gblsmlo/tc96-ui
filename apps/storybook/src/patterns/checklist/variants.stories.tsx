import { Checklist } from '@tc96/patterns'
import { fn } from 'storybook/test'
import { ChecklistCanvas, checklistArgs } from './checklist-fixtures.tsx'
import { checklistPtBr } from '../../vocabulary/pt-br/patterns/checklist.ts'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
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
})

/** When a parent, such as a card or a panel, already frames the list. */
export const Plain = meta.story({ args: { variant: 'plain' } })
