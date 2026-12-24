import { KanbanView } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  ComposedKanban,
  DealKanban,
  KanbanCanvas,
  kanbanArgs,
  kanbanArgTypes,
  type KanbanStoryArgs,
  TaskKanban,
} from './kanban-fixtures.tsx'

const meta = preview.type<{ args: KanbanStoryArgs }>().meta({
  args: kanbanArgs,
  argTypes: kanbanArgTypes,
  component: metaComponent<KanbanStoryArgs>(KanbanView),
  decorators: [KanbanCanvas],
  render: (args) => <ComposedKanban {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Kanban/Compositions',
})

/** For records known by their name alone. */
export const TitleCards = meta.story({
  args: { description: false, fields: false, footer: false, menu: false },
})

/** For many cards on one screen, with one line each. */
export const MinimalCards = meta.story({ args: { display: 'minimal' } })

/** For records the user edits on the card, each field a control. */
export const TaskCards = meta.story({ render: () => <TaskKanban /> })

/** For records the user follows by stage, date and amount. */
export const DealCards = meta.story({ render: () => <DealKanban /> })
