import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Tasks1 as Tasks1Block,
  type Tasks1Props,
} from '@tc96/blocks/data/tasks/tasks-1'
import {
  Tasks2 as Tasks2Block,
  type Tasks2Props,
} from '@tc96/blocks/data/tasks/tasks-2'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { storedStory } from '../shared/stored-story.ts'
import { tasks1Resource, tasks2Resource } from './fixtures/tasks-api.ts'
import { Tasks1Screen, Tasks2Screen } from './fixtures/tasks-screen.tsx'
import {
  now,
  tasks,
  tasksKinds,
  tasksPeople,
  tasksTags,
} from './fixtures/tasks.ts'

const [firstTree] = tasks.filter((task) => task.subtasks?.length)

const firstTreeIds = firstTree ? [firstTree.id] : []

const meta = {
  args: {
    catalogs: { kinds: tasksKinds, people: tasksPeople },
    now,
    onAction: fn(),
    onStateChange: fn(),
    records: tasks,
    tags: tasksTags,
  },
  component: metaComponent<Tasks1Props>(Tasks1Block),
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      usage: `
import { Tasks1, tasks1Definition } from '@tc96/blocks/data/tasks/tasks-1'
import { extendCollection } from '@tc96/patterns/collection/index'

const definition = extendCollection(tasks1Definition, {
  remove: { layouts: ['kanban'] },
  change: { texts: { title: 'Minhas tarefas' } },
})

// A task lists its sub-tasks in \`subtasks\`, and checking a task or a
// sub-task reaches onAction as an edit of \`status\`.
export function TasksScreen({ records, people, kinds, tags, state, onStateChange, onAction }) {
  return (
    <Tasks1
      catalogs={{ kinds, people }}
      definition={definition}
      onAction={onAction}
      onStateChange={onStateChange}
      records={records}
      state={state}
      tags={tags}
    />
  )
}
`,
    },
    layout: 'padded',
  },
  subcomponents: {
    Tasks2: metaComponent<Tasks2Props>(Tasks2Block),
  },
  title: 'Blocks/Data/Tasks',
} satisfies Meta<Tasks1Props>

export default meta

export const Tasks1: StoryObj<typeof meta> = {
  ...storedStory(tasks1Resource),
  name: 'Tasks1',
  render: (args) => <Tasks1Screen {...args} expandedIds={firstTreeIds} />,
}

export const Tasks2: StoryObj<typeof meta> = {
  ...storedStory(tasks2Resource),
  name: 'Tasks2',
  render: (args) => <Tasks2Screen {...args} expandedIds={firstTreeIds} />,
}
