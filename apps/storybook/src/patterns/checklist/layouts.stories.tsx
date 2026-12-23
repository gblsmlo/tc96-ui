import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checklist } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  ChecklistCanvas,
  checklistArgs,
  itemsWithoutMetadata,
} from './checklist-fixtures.tsx'
import { checklistPtBr } from '../../vocabulary/pt-br/patterns/checklist.ts'

const meta = {
  title: 'Patterns/Checklist/Layouts',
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

/** When the surrounding page already names the list, such as a dialog section with its own heading. */
export const WithoutTitle: Story = { args: { title: null } }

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
