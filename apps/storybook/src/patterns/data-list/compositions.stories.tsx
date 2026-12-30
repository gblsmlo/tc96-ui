import { formatDate } from '@tc96/core/helpers/date'
import {
  DataListRow,
  DataListRowContent,
  DataListRowFooter,
  DataListRowHeader,
  DataListRowOpenTrigger,
  DataListRowTitle,
  DataList,
} from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { propertyLabels } from '../../config/vocabulary.ts'
import { dueOf } from '../collection/fixtures/task-fields'
import {
  createCollection,
  initialTasks,
  type Task,
  TIME_ZONE,
} from '../collection/fixtures/tasks'
import { DataListCanvas, dataListControls } from './data-list-fixtures'

const meta = preview.meta({
  args: { collection: createCollection(initialTasks), grouping: null },
  component: DataList<Task>,
  decorators: [DataListCanvas],
  parameters: {
    controls: dataListControls,
  },
  render: (args) => <DataList {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/DataList/Compositions',
})

/** For records scanned by name, with the rest on the same line. */
export const SingleLineRows = meta.story({
  args: {
    columns: [
      { always: true, id: 'title', label: 'Tarefa' },
      {
        always: true,
        className: 'w-20',
        id: 'due',
        label: propertyLabels.dueDate,
      },
    ],
    renderRecord: (task: Task) => (
      <DataListRow>
        <DataListRowHeader>
          <DataListRowTitle>
            <DataListRowOpenTrigger onClick={() => undefined}>
              {task.title}
            </DataListRowOpenTrigger>
          </DataListRowTitle>
          <DataListRowContent>{task.description}</DataListRowContent>
        </DataListRowHeader>
        <DataListRowFooter className="w-20">
          {formatDate(new Date(dueOf(task)), 'day', {
            locale: 'pt-BR',
            timeZone: TIME_ZONE,
          })}
        </DataListRowFooter>
      </DataListRow>
    ),
  },
})
