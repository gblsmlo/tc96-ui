import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordSingleTasks1 as RecordSingleTasks1Block,
  type RecordSingleTasks1Props,
} from '@tc96/blocks/records/record-single-tasks/record-single-tasks-1'
import type { ChecklistItem } from '@tc96/patterns'
import { useState } from 'react'
import { checklistGroupPtBr } from '../../../patterns/checklist/fixtures/checklist-texts.ts'
import {
  recordSingleArgs,
  recordSingleArgTypes,
  recordSingleParameters,
  StatefulRecordSingle,
} from '../shared/record-single/record-single-story.tsx'
import { subtasks, task } from './fixtures/record-single-tasks-1.ts'
import { recordSingleTasks1SchemasPtBr } from './fixtures/record-single-tasks-1-texts.ts'

const meta = {
  component: RecordSingleTasks1Block,
  id: 'blocks-records-tasks-single',
  parameters: recordSingleParameters,
  tags: ['!autodocs'],
  title: 'Blocks/Records/Tasks',
} satisfies Meta<typeof RecordSingleTasks1Block>

export default meta

function Task(args: Readonly<RecordSingleTasks1Props>) {
  const [items, setItems] = useState<readonly ChecklistItem[]>(subtasks)
  const [newItemTitle, setNewItemTitle] = useState('')
  const change = (id: string, next: Partial<ChecklistItem>) =>
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, ...next } : item)),
    )

  return (
    <StatefulRecordSingle
      args={{
        ...args,
        subtasks: {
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
        },
      }}
      block={RecordSingleTasks1Block}
    />
  )
}

export const RecordSingleTasks1: StoryObj<typeof RecordSingleTasks1Block> = {
  args: {
    ...recordSingleArgs,
    ...task,
    schemas: recordSingleTasks1SchemasPtBr,
  },
  argTypes: { ...recordSingleArgTypes, subtasks: { control: false } },
  name: 'RecordSingleTasks1',
  render: (args) => <Task {...args} />,
}
