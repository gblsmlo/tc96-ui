import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Tasks2 as Tasks2Block,
  type Tasks2Props,
} from '@tc96/blocks/data/tasks/tasks-2'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { storedStory } from '../shared/stored-story.ts'
import { tasks2Resource } from './fixtures/tasks-api.ts'
import { Tasks2Screen } from './fixtures/tasks-screen.tsx'
import {
  now,
  tasks2,
  tasks2Kinds,
  tasks2People,
  tasks2Tags,
} from './fixtures/tasks2.ts'

const [firstTree] = tasks2.filter((task) => task.subtasks?.length)

const firstTreeIds = firstTree ? [firstTree.id] : []

const meta = {
  args: {
    catalogs: { kinds: tasks2Kinds, people: tasks2People },
    now,
    onAction: fn(),
    onStateChange: fn(),
    records: tasks2,
    tags: tasks2Tags,
  },
  component: metaComponent<Tasks2Props>(Tasks2Block),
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
import { Tasks2, tasks2Definition } from '@tc96/blocks/data/tasks/tasks-2'
import { extendCollection } from '@tc96/patterns/collection/index'

const definition = extendCollection(tasks2Definition, {
  remove: { layouts: ['kanban'] },
  change: { texts: { title: 'Minhas tarefas' } },
})

// A task lists its sub-tasks in \`subtasks\`, and checking a task or a
// sub-task reaches onAction as an edit of \`status\`.
export function TasksScreen({ records, people, kinds, tags, state, onStateChange, onAction }) {
  return (
    <Tasks2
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
  title: 'Blocks/Data/Tasks',
} satisfies Meta<Tasks2Props>

export default meta

export const Tasks2: StoryObj<typeof meta> = {
  ...storedStory(tasks2Resource),
  name: 'Tasks2',
  render: (args) => <Tasks2Screen {...args} expandedIds={firstTreeIds} />,
}
