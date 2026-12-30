import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordSingleTask1 as RecordSingleTask1Block,
  type RecordSingleTask1Props,
  type RecordSingleTask1Subtasks,
} from '@tc96/blocks/records/record-single'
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
} from './fixtures/record-single-task-1.ts'
import { recordSingleTask1SchemasPtBr } from './fixtures/record-single-task-1-texts.ts'

const meta = {
  component: RecordSingleTask1Block,
  parameters: recordSingleParameters,
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Single',
} satisfies Meta<typeof RecordSingleTask1Block>

export default meta

const record = 'task-statements'

function Task(args: Readonly<RecordSingleTask1Props>) {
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

  const steps: RecordSingleTask1Subtasks = {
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
      block={RecordSingleTask1Block}
      props={{
        ...page,
        subtasks: steps,
      }}
    />
  )
}

export const RecordSingleTask1: StoryObj<typeof RecordSingleTask1Block> = {
  ...recordActivityStory(record, {
    entries: taskActivities,
    seenAt: taskActivitySeenAt,
  }),
  args: {
    ...recordSingleArgs,
    ...task,
    schemas: recordSingleTask1SchemasPtBr,
  },
  argTypes: { ...recordSingleArgTypes, subtasks: { control: false } },
  name: 'RecordSingleTask1',
  render: (args) => <Task {...args} />,
}
