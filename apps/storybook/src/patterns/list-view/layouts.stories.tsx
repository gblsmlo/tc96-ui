import {
  ListRow,
  ListRowBody,
  ListRowExpandToggle,
  ListRowField,
  ListRowOpenTrigger,
  ListRowTitle,
  ListRowTrailing,
  ListView,
} from '@tc96/patterns'
import { Text } from '@tc96/primitives/text'
import preview from '../../../.storybook/preview'
import {
  ListViewCanvas,
  listViewControls,
  type SubTask,
  subTaskCollection,
} from './list-view-fixtures'

const meta = preview.meta({
  args: { collection: subTaskCollection, grouping: null },
  component: ListView<SubTask>,
  decorators: [ListViewCanvas],
  parameters: { controls: listViewControls },
  render: (args) => <ListView {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/ListView/Layouts',
})

/** For records that hold records of their own. */
export const Tree = meta.story({
  args: {
    defaultExpandedIds: ['t1'],
    getExpandToggleLabel: (task: SubTask, expanded: boolean) =>
      `${expanded ? 'Recolher' : 'Expandir'} ${task.title}`,
    getSubRecords: (task: SubTask) => task.subtasks,
    renderRecord: (task: SubTask) => (
      <ListRow>
        <ListRowExpandToggle />
        <ListRowBody>
          <ListRowTitle>
            <ListRowOpenTrigger onClick={() => undefined}>
              {task.title}
            </ListRowOpenTrigger>
          </ListRowTitle>
        </ListRowBody>
        <ListRowTrailing>
          <ListRowField always>
            <Text foreground="muted" size="sm">
              {task.assignee}
            </Text>
          </ListRowField>
        </ListRowTrailing>
      </ListRow>
    ),
  },
})
