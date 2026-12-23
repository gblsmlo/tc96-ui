import {
  RecordDialogTasks1,
  type RecordDialogTasks1Values,
} from '@tc96/blocks/application/record-dialog/tasks/record-dialog-tasks-1'
import { Tasks1 } from '@tc96/blocks/data/tasks/tasks-1'
import { PageFrame, Text } from '@tc96/ui/web'
import { useState } from 'react'
import type { NewTask } from '../../api/tasks.ts'
import { useTasks } from './use-tasks.ts'
import { recordDialogTasks1PtBr } from '../../texts/record-dialog-tasks-1.ts'
import { tasks1DefinitionPtBr } from '../../texts/tasks-1-definition.ts'

const toOption = ({ id, label }: { id: string; label: string }) => ({
  label,
  value: id,
})

const toTask = (values: RecordDialogTasks1Values): NewTask => ({
  assigneeIds: [...values.assigneeIds],
  dueAt: values.dueAt,
  kindId: values.kindId,
  priority: values.priority,
  status: values.status ?? 'todo',
  tagIds: [...values.tagIds],
  title: values.title,
})

export function PageTasks() {
  const [creating, setCreating] = useState(false)
  const tasks = useTasks({ onCreate: () => setCreating(true) })
  const { kinds = [], people = [], tags = [] } = tasks.catalogs ?? {}

  return (
    <>
      <PageFrame
        header={
          tasks.writeFailed ? (
            <Text foreground="destructive" role="alert" size="sm">
              Não foi possível salvar a mudança. Tente de novo.
            </Text>
          ) : null
        }
      >
        <Tasks1
          definition={tasks1DefinitionPtBr}
          catalogs={{ kinds, people }}
          error={tasks.error}
          filtered={Object.keys(tasks.state.filters).length > 0}
          onAction={tasks.onAction}
          onStateChange={tasks.onStateChange}
          pageCount={tasks.page?.pageCount}
          pending={tasks.pending}
          records={tasks.page?.records ?? []}
          state={tasks.state}
          tags={tags}
          total={tasks.page?.total}
          locale="pt-BR"
        />
      </PageFrame>
      <RecordDialogTasks1
        {...recordDialogTasks1PtBr}
        defaultValues={{ status: 'todo', visibility: 'workspace' }}
        onCreate={async (values) => {
          try {
            await tasks.create(toTask(values))
          } catch {
            throw new Error('Não foi possível criar a tarefa. Tente de novo.')
          }
        }}
        onOpenChange={setCreating}
        open={creating}
        options={{
          assigneeIds: people.map(toOption),
          kindId: kinds.map(toOption),
          tagIds: tags.map((tag) => ({ ...toOption(tag), tone: tag.tone })),
        }}
        locale="pt-BR"
      />
    </>
  )
}
