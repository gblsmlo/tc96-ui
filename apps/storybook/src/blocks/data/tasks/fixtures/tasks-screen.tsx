import {
  RecordDialogTasks1,
  type RecordDialogTasks1Values,
} from '@tc96/blocks/records/record-dialog'
import {
  Tasks1,
  type Tasks1Props,
  type TasksTask,
} from '@tc96/blocks/data/tasks/tasks-1'
import { Tasks2 } from '@tc96/blocks/data/tasks/tasks-2'
import {
  type CollectionCreateDialog,
  CollectionScreen,
} from '../../shared/collection-screen.tsx'
import { tasks1Resource, tasks2Resource } from './tasks-api.ts'
import {
  recordDialogTasks1DisplayLabels,
  recordDialogTasks1Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-tasks'
import { recordDialogTasks1Schema } from '@tc96/blocks/records/record-dialog-tasks/record-dialog-tasks-1'
import { withTexts } from '@tc96/core/texts'

type TasksScreenProps = Pick<
  Tasks1Props,
  'catalogs' | 'now' | 'onAction' | 'onStateChange' | 'tags'
> & { readonly expandedIds?: readonly string[] }

const taskOf = (values: RecordDialogTasks1Values): TasksTask => ({
  assigneeIds: [...values.assigneeIds],
  creatorId: null,
  dueAt: values.dueAt,
  id: `nova-${crypto.randomUUID()}`,
  kindId: values.kindId,
  priority: values.priority,
  status: values.status ?? 'todo',
  tagIds: [...values.tagIds],
  title: values.title,
  updatedAt: new Date().toISOString(),
})

const createTask =
  ({ catalogs, tags }: TasksScreenProps) =>
  ({ add, onOpenChange, open }: CollectionCreateDialog) => (
    <RecordDialogTasks1
      displayLabels={recordDialogTasks1DisplayLabels}
      schema={withTexts(recordDialogTasks1Schema, recordDialogTasks1Texts)}
      defaultValues={{ status: 'todo', visibility: 'workspace' }}
      locale="pt-BR"
      onCreate={(values) => add(taskOf(values))}
      onOpenChange={onOpenChange}
      open={open}
      options={{
        assigneeIds: (catalogs?.people ?? []).map((person) => ({
          imageUrl: person.imageUrl,
          label: person.label,
          value: person.id,
        })),
        kindId: (catalogs?.kinds ?? []).map((kind) => ({
          label: kind.label,
          value: kind.id,
        })),
        tagIds: (tags ?? []).map((tag) => ({
          label: tag.label,
          tone: tag.tone,
          value: tag.id,
        })),
      }}
    />
  )

export const Tasks1Screen = (props: TasksScreenProps) => (
  <CollectionScreen
    locale="pt-BR"
    {...props}
    block={Tasks1}
    create={createTask(props)}
    resource={tasks1Resource}
  />
)

export const Tasks2Screen = (props: TasksScreenProps) => (
  <CollectionScreen
    locale="pt-BR"
    {...props}
    block={Tasks2}
    create={createTask(props)}
    resource={tasks2Resource}
  />
)
