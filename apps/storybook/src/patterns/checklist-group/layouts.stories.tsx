import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChecklistGroup } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  ChecklistCanvas,
  itemsWithoutMetadata,
} from '../checklist/checklist-fixtures.tsx'
import { checklistGroupArgs, statusFilter } from './checklist-group-fixtures.ts'
import { checklistGroupPtBr } from '../../vocabulary/pt-br/patterns/checklist.ts'

const meta = {
  title: 'Patterns/ChecklistGroup/Layouts',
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

/** When the reader has to narrow a long list; the filter sits in the header, before the add action. */
export const FilterBeforeAddAction: Story = {
  args: { filter: { ...statusFilter, onFilterValuesChange: fn() } },
}

/** When new items come only from the draft row, so the header keeps the title and the count alone. */
export const WithoutAddAction: Story = { args: { showAddAction: false } }

/** When items carry no author or due date, so the rows hold only the checkbox and the title. */
export const WithoutMetadata: Story = { args: { items: itemsWithoutMetadata } }

/** When a title opens the item in a preview or a page instead of renaming it in place. */
export const TitlesAsButtons: Story = { args: { onItemClick: fn() } }

/** When the consumer has to say something about the list, such as a failed save, right below it. */
export const FeedbackBelowList: Story = {
  args: {
    feedback: (
      <p className="text-muted-foreground text-sm">
        Não foi possível salvar a última alteração.
      </p>
    ),
  },
}
