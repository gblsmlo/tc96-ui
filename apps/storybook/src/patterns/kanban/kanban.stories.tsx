import {
  KanbanBadge,
  KanbanCard,
  KanbanCardAction,
  KanbanCardActionButton,
  KanbanCardBody,
  KanbanCardControl,
  KanbanCardDescription,
  KanbanCardField,
  KanbanCardFieldLabel,
  KanbanCardFieldValue,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardOpenTrigger,
  KanbanCardSkeleton,
  KanbanCardTitle,
  KanbanColumn,
  KanbanColumnSelector,
  KanbanColumnSettings,
  KanbanView,
} from '@tc96/patterns'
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
  subcomponents: {
    KanbanBadge,
    KanbanCard,
    KanbanCardAction,
    KanbanCardActionButton,
    KanbanCardBody,
    KanbanCardControl,
    KanbanCardDescription,
    KanbanCardField,
    KanbanCardFieldLabel,
    KanbanCardFieldValue,
    KanbanCardFooter,
    KanbanCardHeader,
    KanbanCardOpenTrigger,
    KanbanCardSkeleton,
    KanbanCardTitle,
    KanbanColumn,
    KanbanColumnSelector,
    KanbanColumnSettings,
  },
  tags: ['autodocs'],
  title: 'Patterns/Kanban',
})

export const Default = meta.story()
