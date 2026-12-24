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
  title: 'Patterns/Kanban/Variants',
})

/** For a card that is not in effect, such as a draft. */
export const CardDimmed = meta.story({ args: { dimmed: true } })

/** For the card whose record is open beside the board. */
export const CardSelected = meta.story({ args: { selected: true } })
