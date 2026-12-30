import {
  ArrowUpIcon,
  AtIcon,
  FileTextIcon,
  PaperclipIcon,
} from '@phosphor-icons/react'
import {
  type ActivityCommentEntry,
  ActivityComposer,
  ActivityComposerQuote,
  ActivityFeed,
  Checklist,
  ChecklistGroup,
  type ChecklistItem,
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerItem,
  ComposerList,
  ComposerPopup,
  ComposerSubmit,
  type ComposerValue,
  defaultActivityValue,
  RecordGroup,
  RecordGroupItem,
  RecordProperties,
  useComposerContext,
} from '@tc96/patterns'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { Separator } from '@tc96/primitives/separator'
import { Text } from '@tc96/primitives/text'
import gmail from '@thesvg/icons/gmail'
import { useEffect, useRef, useState } from 'react'
import {
  checklistGroupPtBr,
  checklistPtBr,
} from '../../checklist/fixtures/checklist-texts.ts'
import {
  taskDisplayLabels,
  taskPropertiesLabels,
  taskPropertiesOptions,
  taskPropertiesSchema,
  type TaskPropertiesValue,
  taskPropertiesValue,
} from '../../record-properties/fixtures/task-properties.tsx'
import {
  applyTaskActivityValue,
  documentLinks,
  paragraphs,
  taskActivitySchema,
  taskPeople,
  taskTitle,
} from './single-shell-fixtures.tsx'

function TaskHeader() {
  return (
    <div className="flex flex-col gap-1">
      <Text
        family="heading"
        render={<h1>{taskTitle}</h1>}
        size="2xl"
        tracking="tight"
        weight="semibold"
      />
      <Text foreground="muted" render={<p />} size="sm">
        Prazo fatal em 12/12. Reunir os extratos e redigir a peça de defesa.
      </Text>
    </div>
  )
}

export function TaskBody() {
  return (
    <div className="flex flex-col gap-3">
      {paragraphs.map((paragraph) => (
        <Text key={paragraph} leading="relaxed" render={<p />}>
          {paragraph}
        </Text>
      ))}
    </div>
  )
}

const TASK_RESPONSE_MS = 800

function useTaskProperties() {
  const [value, setValue] = useState<TaskPropertiesValue | null>(null)

  useEffect(() => {
    const response = setTimeout(
      () => setValue(taskPropertiesValue),
      TASK_RESPONSE_MS,
    )
    return () => clearTimeout(response)
  }, [])

  return {
    loading: value === null,
    onValueChange: (next: TaskPropertiesValue) => setValue(next),
    value: value ?? undefined,
  }
}

function TaskProperties() {
  return (
    <RecordProperties
      {...useTaskProperties()}
      ariaLabel="Propriedades da tarefa"
      displayLabels={taskDisplayLabels}
      labelIcons={false}
      labels={taskPropertiesLabels}
      options={taskPropertiesOptions}
      schema={taskPropertiesSchema}
    />
  )
}

function useTaskSteps(initialItems: readonly ChecklistItem[] = []) {
  const [items, setItems] = useState(initialItems)
  const [newItemTitle, setNewItemTitle] = useState('')

  return {
    items,
    newItemTitle,
    onCreate: (title: string, completed: boolean) => {
      setItems((current) => [
        ...current,
        { completed, id: `item-${current.length + 1}`, title },
      ])
      setNewItemTitle('')
    },
    onItemCompletionChange: (id: string, completed: boolean) =>
      setItems((current) =>
        current.map((item) => (item.id === id ? { ...item, completed } : item)),
      ),
    onItemDelete: (id: string) =>
      setItems((current) => current.filter((item) => item.id !== id)),
    onItemMove: (id: string, targetIndex: number) =>
      setItems((current) => {
        const moving = current.find((item) => item.id === id)
        if (!moving) return current
        const rest = current.filter((item) => item.id !== id)
        return [
          ...rest.slice(0, targetIndex),
          moving,
          ...rest.slice(targetIndex),
        ]
      }),
    onItemRename: (id: string, title: string) =>
      setItems((current) =>
        current.map((item) => (item.id === id ? { ...item, title } : item)),
      ),
    onNewItemTitleChange: setNewItemTitle,
  }
}

function TaskDocumentsCard() {
  return (
    <RecordGroup title="Documento" variant="card">
      {documentLinks.map(({ href, id, label, meta }) => (
        <RecordGroupItem
          href={href}
          key={id}
          leading={<FileTextIcon aria-hidden />}
          meta={meta}
          title={label}
        />
      ))}
    </RecordGroup>
  )
}

function TaskChecklist() {
  return (
    <Checklist
      {...checklistPtBr}
      {...useTaskSteps()}
      ariaLabel="Subtarefas"
      locale="pt-BR"
      title="Subtarefas"
      variant="plain"
    />
  )
}

function MentionButton() {
  const { insertTrigger } = useComposerContext()
  return (
    <Button
      aria-label="Mencionar pessoa"
      onClick={() => insertTrigger('@')}
      size="icon-sm"
      variant="ghost"
    >
      <AtIcon aria-hidden="true" />
    </Button>
  )
}

function TaskActivity() {
  const [value, setValue] = useState(defaultActivityValue(taskActivitySchema))
  const [quoted, setQuoted] = useState<ActivityCommentEntry>()
  const [draft, setDraft] = useState<ComposerValue>([])
  const field = useRef<HTMLDivElement>(null)
  const visible = applyTaskActivityValue(value)
  return (
    <ActivityFeed
      collapsibleGroups
      composer={
        <ActivityComposer
          leading={
            <Avatar aria-hidden="true" size="sm">
              <AvatarFallback>MC</AvatarFallback>
            </Avatar>
          }
        >
          {quoted ? (
            <ActivityComposerQuote
              actor={quoted.actor.label}
              onRemove={() => setQuoted(undefined)}
              removeLabel="Remover citação"
            >
              {quoted.body}
            </ActivityComposerQuote>
          ) : null}
          <Composer
            onSubmit={() => {
              setDraft([])
              setQuoted(undefined)
            }}
            onValueChange={setDraft}
            triggers={[{ character: '@', items: taskPeople }]}
            value={draft}
          >
            <ComposerInput
              aria-label="Comentário"
              placeholder="Escreva um comentário. Use @ para mencionar."
              ref={field}
            />
            <ComposerPopup>
              <ComposerList>
                {(item) => (
                  <ComposerItem key={item.id} value={item}>
                    {item.label}
                  </ComposerItem>
                )}
              </ComposerList>
            </ComposerPopup>
            <ComposerActions>
              <ComposerActionGroup>
                <Button
                  aria-label="Anexar arquivo"
                  size="icon-sm"
                  variant="ghost"
                >
                  <PaperclipIcon aria-hidden="true" />
                </Button>
                <MentionButton />
              </ComposerActionGroup>
              <ComposerActionGroup align="end">
                <ComposerSubmit
                  render={
                    <Button aria-label="Comentar" size="icon">
                      <ArrowUpIcon aria-hidden="true" />
                    </Button>
                  }
                />
              </ComposerActionGroup>
            </ComposerActions>
          </Composer>
        </ActivityComposer>
      }
      count={visible.length}
      entries={visible}
      locale="pt-BR"
      now={new Date('2026-12-06T18:00:00.000Z')}
      entryActions={(entry) =>
        entry.kind === 'comment'
          ? [{ id: 'reply', label: 'Responder' }]
          : undefined
      }
      onEntryAction={(entry) => {
        if (entry.kind !== 'comment') return
        setQuoted(entry)
        field.current?.focus()
      }}
      onValueChange={setValue}
      people={taskPeople}
      brands={{ gmail }}
      schema={taskActivitySchema}
      timeZone="America/Sao_Paulo"
      value={value}
      variant="plain"
    />
  )
}

const pendingSteps: readonly ChecklistItem[] = [
  { completed: false, id: 'item-1', title: 'Reunir os extratos' },
  { completed: true, id: 'item-2', title: 'Redigir a peça de defesa' },
]

export function TaskChecklistGroup() {
  return (
    <ChecklistGroup
      {...checklistGroupPtBr}
      {...useTaskSteps(pendingSteps)}
      ariaLabel="Subtarefas"
      locale="pt-BR"
      title="Subtarefas"
    />
  )
}

export function TaskFooter() {
  return (
    <Text foreground="muted" render={<p />} size="sm">
      Atualizado em 06/12 por Marina Alves.
    </Text>
  )
}

export const singleShellArgs = {
  children: (
    <>
      <TaskBody />
      <div className="pt-4">
        <TaskChecklist />
      </div>
      <Separator />
      <TaskActivity />
    </>
  ),
  header: (
    <>
      <TaskHeader />
      <TaskProperties />
    </>
  ),
  sidebar: <TaskDocumentsCard />,
}
