import {
  DataListRow,
  DataListRowBody,
  DataListRowExpandToggle,
  DataListRowField,
  DataListRowOpenTrigger,
  DataListRowTitle,
  DataList,
} from '@tc96/patterns'
import { Text } from '@tc96/primitives/text'
import preview from '../../../.storybook/preview'
import { propertyLabels } from '../../config/vocabulary.ts'
import {
  DataListCanvas,
  dataListControls,
  type SubTask,
  subTaskCollection,
} from './data-list-fixtures'

const meta = preview.meta({
  args: { collection: subTaskCollection, grouping: null },
  component: DataList<SubTask>,
  decorators: [DataListCanvas],
  parameters: { controls: dataListControls },
  render: (args) => <DataList {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/DataList/Layouts',
})

/** For records that hold records of their own. */
export const Tree = meta.story({
  args: {
    columns: [
      { always: true, id: 'title', label: 'Tarefa' },
      {
        always: true,
        className: 'w-32',
        id: 'assignee',
        label: propertyLabels.owner,
      },
    ],
    defaultExpandedIds: ['t1'],
    getExpandToggleLabel: (task: SubTask, expanded: boolean) =>
      `${expanded ? 'Recolher' : 'Expandir'} ${task.title}`,
    getSubRecords: (task: SubTask) => task.subtasks,
    renderRecord: (task: SubTask) => (
      <DataListRow>
        <DataListRowExpandToggle />
        <DataListRowBody>
          <DataListRowTitle>
            <DataListRowOpenTrigger onClick={() => undefined}>
              {task.title}
            </DataListRowOpenTrigger>
          </DataListRowTitle>
        </DataListRowBody>
        <DataListRowField always className="w-32" columnId="assignee">
          <Text foreground="muted" size="sm">
            {task.assignee}
          </Text>
        </DataListRowField>
      </DataListRow>
    ),
  },
})
