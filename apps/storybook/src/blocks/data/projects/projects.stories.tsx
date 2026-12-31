import type { Meta, StoryObj } from '@storybook/react-vite'
import { Projects, type ProjectsProps } from '@tc96/blocks/data/projects'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import {
  assignees,
  pageSize,
  queueExpandedIds,
  queueTasks,
  savedViews,
  tags,
  tasks,
  types,
} from './fixtures/projects.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'
import { projectTasksResource, queueResource } from './fixtures/projects-api.ts'

import {
  projectsQueueDefinition,
  projectsTasksDefinition,
} from '@tc96/blocks/data/projects'
import { withTexts } from '@tc96/core/texts'
import {
  projectsQueueTexts,
  projectsTasksTexts,
} from '@tc96/locales/pt-BR/blocks/data/projects'
const active = tasks.filter((task) => !task.archived)

const meta = {
  args: {
    context: 'queue',
    definition: withTexts(projectsQueueDefinition, projectsQueueTexts),
    defaultState: { expandedIds: queueExpandedIds },
    onAction: fn(),
    onStateChange: fn(),
    pageCount: Math.ceil(queueTasks.length / pageSize),
    records: queueTasks.slice(0, pageSize),
    search: '',
    total: queueTasks.length,
  },
  component: metaComponent<ProjectsProps>(Projects),
  parameters: {
    docs: {
      usage: `
import { Projects } from '@tc96/blocks/data/projects'

export function QueueScreen({ tasks, total, state, onStateChange, onAction }) {
  return (
    <Projects
      context="queue"
      onAction={onAction}
      onStateChange={onStateChange}
      pageCount={Math.ceil(total / state.pageSize)}
      records={tasks}
      state={state}
      total={total}
    />
  )
}
`,
    },
    layout: 'padded',
  },
  render: (args) => <Projects<undefined> locale="pt-BR" {...args} />,
  title: 'Blocks/Data/Projects',
} satisfies Meta<ProjectsProps>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  ...storedStory(queueResource),
  name: 'Projects',
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Projects}
      expandedIds={queueExpandedIds}
      resource={queueResource}
    />
  ),
}

const tasksArgs = {
  catalogs: { people: assignees, tags, types },
  context: 'tasks',
  definition: withTexts(projectsTasksDefinition, projectsTasksTexts),
  defaultState: {},
  pageCount: Math.ceil(active.length / pageSize),
  records: active.slice(0, pageSize),
  savedViews,
  search: '',
  total: active.length,
} as const

export const Tasks: Story = {
  ...storedStory(projectTasksResource),
  args: tasksArgs,
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Projects}
      resource={projectTasksResource}
    />
  ),
}
