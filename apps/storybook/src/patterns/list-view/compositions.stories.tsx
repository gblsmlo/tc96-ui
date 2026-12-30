import {
  ListRow,
  ListRowContent,
  ListRowFooter,
  ListRowHeader,
  ListRowOpenTrigger,
  ListRowTitle,
  ListView,
} from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { dayKey, dueOf } from '../collection/fixtures/task-fields'
import {
  createCollection,
  initialTasks,
  type Task,
} from '../collection/fixtures/tasks'
import { ListViewCanvas, listViewControls } from './list-view-fixtures'

const meta = preview.meta({
  args: { collection: createCollection(initialTasks), grouping: null },
  component: ListView<Task>,
  decorators: [ListViewCanvas],
  parameters: {
    controls: listViewControls,
  },
  render: (args) => <ListView {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/ListView/Compositions',
})

/** For records scanned by name, with the rest on the same line. */
export const SingleLineRows = meta.story({
  args: {
    renderRecord: (task: Task) => (
      <ListRow>
        <ListRowHeader>
          <ListRowTitle>
            <ListRowOpenTrigger onClick={() => undefined}>
              {task.title}
            </ListRowOpenTrigger>
          </ListRowTitle>
          <ListRowContent>{task.description}</ListRowContent>
        </ListRowHeader>
        <ListRowFooter>{dayKey(dueOf(task))}</ListRowFooter>
      </ListRow>
    ),
  },
})
