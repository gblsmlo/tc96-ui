import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tasks1, type Tasks1Props } from '@tc96/blocks/data/tasks/tasks-1'
import {
  Tasks3 as Tasks3Block,
  type Tasks3Props,
} from '@tc96/blocks/data/tasks/tasks-3'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'
import {
  tasks1Resource,
  tasks2Resource,
  unassignedResource,
} from './fixtures/tasks-api.ts'
import {
  kinds,
  now,
  people,
  savedViews,
  tags,
  tasksByDue,
} from './fixtures/tasks.ts'
import { Tasks1Screen, Tasks2Screen } from './fixtures/tasks-screen.tsx'
import {
  tasks2,
  tasks2Kinds,
  tasks2People,
  tasks2Tags,
} from './fixtures/tasks2.ts'
import { tasks1DefinitionPtBr } from './fixtures/tasks-1-definition-texts.ts'
import { unassignedProjects, unassignedTasks } from './fixtures/tasks-3.ts'

const pageSize = 20

const firstPage = tasksByDue.slice(0, pageSize)

const meta = {
  args: {
    catalogs: { kinds, people },
    defaultState: { groupBy: null, layout: 'list' },
    now,
    onAction: fn(),
    onStateChange: fn(),
    pageCount: Math.ceil(tasksByDue.length / pageSize),
    records: firstPage,
    savedViews,
    tags,
    total: tasksByDue.length,
  },
  component: metaComponent<Tasks1Props>(Tasks1),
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

// Tasks2 takes the same props. A task lists its sub-tasks in \`subtasks\`, and
// checking a task or a sub-task reaches onAction as an edit of \`status\`.
`,
    },
    layout: 'padded',
  },
  render: (args) => (
    <Tasks1 definition={tasks1DefinitionPtBr} locale="pt-BR" {...args} />
  ),
  subcomponents: { Tasks3: metaComponent<Tasks3Props>(Tasks3Block) },
  title: 'Blocks/Data/Tasks',
} satisfies Meta<Tasks1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  ...storedStory(tasks1Resource),
  name: 'Tasks1',
  render: (args) => <Tasks1Screen {...args} />,
}

const [firstTree] = tasks2.filter((task) => task.subtasks?.length)

const firstTreeIds = firstTree ? [firstTree.id] : []

export const Tasks2: Story = {
  ...storedStory(tasks2Resource),
  args: {
    catalogs: { kinds: tasks2Kinds, people: tasks2People },
    records: tasks2,
    savedViews: [],
    tags: tasks2Tags,
  },
  name: 'Tasks2',
  render: (args) => <Tasks2Screen {...args} expandedIds={firstTreeIds} />,
}

export const Tasks3: StoryObj<Tasks3Props> = {
  ...storedStory(unassignedResource),
  args: {
    catalogs: { projects: unassignedProjects },
    onAction: fn(),
    onStateChange: fn(),
    records: unassignedTasks,
  },
  name: 'Tasks3',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Tasks3Block}
      locale="pt-BR"
      resource={unassignedResource}
    />
  ),
}
