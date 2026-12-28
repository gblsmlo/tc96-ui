import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordSingleTasks1 as RecordSingleTasks1Block,
  type RecordSingleTasks1Props,
  type RecordSingleTasks1Subtasks,
} from '@tc96/blocks/records/record-single-tasks/record-single-tasks-1'
import type { ChecklistItem } from '@tc96/patterns'
import { useState } from 'react'
import { checklistGroupPtBr } from '../../../patterns/checklist/fixtures/checklist-texts.ts'
import { recordActivityStory } from '../shared/record-single/record-activity-story.ts'
import {
  type PageArgs,
  RecordSingleCanvas,
  recordSingleArgs,
  recordSingleArgTypes,
  recordSingleParameters,
  useRecordSingle,
} from '../shared/record-single/record-single-story.tsx'
import { useRecordActivity } from '../shared/record-single/use-record-activity.ts'
import {
  subtasks,
  task,
  taskActivities,
  taskActivitySeenAt,
} from './fixtures/record-single-tasks-1.ts'
import { recordSingleTasks1SchemasPtBr } from './fixtures/record-single-tasks-1-texts.ts'

const meta = {
  component: RecordSingleTasks1Block,
  id: 'blocks-records-tasks-single',
  parameters: recordSingleParameters,
  tags: ['!autodocs'],
  title: 'Blocks/Records/Tasks',
} satisfies Meta<typeof RecordSingleTasks1Block>

export default meta

const record = 'task-statements'

function Task(args: Readonly<RecordSingleTasks1Props>) {
  const page = useRecordActivity(
    record,
    useRecordSingle(args as unknown as PageArgs),
  )
  const [items, setItems] = useState<readonly ChecklistItem[]>(subtasks)
  const [newItemTitle, setNewItemTitle] = useState('')
  const change = (id: string, next: Partial<ChecklistItem>) =>
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, ...next } : item)),
    )

  const steps: RecordSingleTasks1Subtasks = {
    ...checklistGroupPtBr,
    ariaLabel: 'Subtarefas',
    items,
    newItemTitle,
    onCreate: (title, completed) => {
      setItems((current) => [
        ...current,
        { completed, id: `subtask-${current.length + 1}`, title },
      ])
      setNewItemTitle('')
    },
    onItemCompletionChange: (id, completed) => change(id, { completed }),
    onItemDelete: (id) =>
      setItems((current) => current.filter((item) => item.id !== id)),
    onItemMove: (id, target) =>
      setItems((current) => {
        const moving = current.find((item) => item.id === id)
        if (!moving) return current
        const rest = current.filter((item) => item.id !== id)
        return [...rest.slice(0, target), moving, ...rest.slice(target)]
      }),
    onItemRename: (id, title) => change(id, { title }),
    onNewItemTitleChange: setNewItemTitle,
    title: 'Subtarefas',
  }

  return (
    <RecordSingleCanvas
      block={RecordSingleTasks1Block}
      props={{
        ...page,
        subtasks: steps,
      }}
    />
  )
}

export const RecordSingleTasks1: StoryObj<typeof RecordSingleTasks1Block> = {
  ...recordActivityStory(record, {
    entries: taskActivities,
    seenAt: taskActivitySeenAt,
  }),
  args: {
    ...recordSingleArgs,
    ...task,
    schemas: recordSingleTasks1SchemasPtBr,
  },
  argTypes: { ...recordSingleArgTypes, subtasks: { control: false } },
  name: 'RecordSingleTasks1',
  render: (args) => <Task {...args} />,
}
