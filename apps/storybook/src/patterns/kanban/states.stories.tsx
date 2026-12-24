import { KanbanView } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  ComposedKanban,
  KanbanCanvas,
  kanbanArgs,
  kanbanArgTypes,
  type KanbanStoryArgs,
} from './kanban-fixtures.tsx'

const meta = preview.type<{ args: KanbanStoryArgs }>().meta({
  args: kanbanArgs,
  argTypes: kanbanArgTypes,
  component: metaComponent<KanbanStoryArgs>(KanbanView),
  decorators: [KanbanCanvas],
  render: (args) => <ComposedKanban {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Kanban/States',
})

/** The cards are on their way; the user already reads the columns. */
export const Loading = meta.story({ args: { loading: true } })
