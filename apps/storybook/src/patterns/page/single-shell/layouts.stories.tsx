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
  SingleShell,
  useComposerContext,
} from '@tc96/patterns'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { Separator } from '@tc96/primitives/separator'
import { Text } from '@tc96/primitives/text'
import gmail from '@thesvg/icons/gmail'
import { useEffect, useRef, useState } from 'react'
import preview from '../../../../.storybook/preview'
import {
  addItem,
  moveItem,
  removeItem,
  updateItem,
} from '../../checklist/checklist-fixtures.tsx'
import { checklistLabels } from '../../checklist/fixtures/checklist-texts.ts'
import {
  taskDisplayLabels,
  taskPropertiesLabels,
  taskPropertiesOptions,
  taskPropertiesSchema,
  type TaskPropertiesValue,
  taskPropertiesValue,
} from '../../record-properties/fixtures/task-properties.tsx'
import { mobile } from '../page-frame/page-frame-fixtures.tsx'
import {
  applyTaskActivityValue,
  documentLinks,
  paragraphs,
  SingleShellCanvas,
  singleShellControls,
  singleShellParameters,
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

function TaskBody() {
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

function TaskProperties() {
  const [value, setValue] = useState<TaskPropertiesValue>()

  useEffect(() => {
    const response = setTimeout(() => setValue(taskPropertiesValue), 800)
    return () => clearTimeout(response)
  }, [])

  return (
    <RecordProperties
      ariaLabel="Propriedades da tarefa"
      displayLabels={taskDisplayLabels}
      labelIcons={false}
      labels={taskPropertiesLabels}
      loading={value === undefined}
      onValueChange={setValue}
      options={taskPropertiesOptions}
      schema={taskPropertiesSchema}
      value={value}
    />
  )
}

function TaskChecklist() {
  const [items, setItems] = useState<readonly ChecklistItem[]>([])
  const [newItemTitle, setNewItemTitle] = useState('')

  return (
    <Checklist
      ariaLabel="Subtarefas"
      items={items}
      labels={checklistLabels}
      locale="pt-BR"
      newItemTitle={newItemTitle}
      onCreate={(title, completed) => {
        setItems((current) => addItem(current, title, completed))
        setNewItemTitle('')
      }}
      onItemCompletionChange={(id, completed) =>
        setItems((current) => updateItem(current, id, { completed }))
      }
      onItemDelete={(id) => setItems((current) => removeItem(current, id))}
      onItemMove={(id, targetIndex) =>
        setItems((current) => moveItem(current, id, targetIndex))
      }
      onItemRename={(id, title) =>
        setItems((current) => updateItem(current, id, { title }))
      }
      onNewItemTitleChange={setNewItemTitle}
      title="Subtarefas"
      variant="plain"
    />
  )
}

function TaskDocumentsCard() {
  return (
    <RecordGroup title="Documento" variant="card">
      {documentLinks.map((link) => (
        <RecordGroupItem
          href={link.href}
          key={link.id}
          leading={<FileTextIcon aria-hidden />}
          meta={link.meta}
          title={link.label}
        />
      ))}
    </RecordGroup>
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

const meta = preview.meta({
  args: {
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
  },
  component: SingleShell,
  decorators: [SingleShellCanvas],
  parameters: {
    controls: singleShellControls,
    ...singleShellParameters,
  },
  tags: ['!autodocs'],
  title: 'Patterns/Page/SingleShell/Layouts',
})

/** For a sidebar the user reads before the record. */
export const SidebarOnLeft = meta.story({ args: { sidebarSide: 'left' } })

/** For a title or properties that need the width of the whole page. */
export const HeaderAcrossSidebar = meta.story({ args: { headerSpan: 'full' } })

/** On a phone or a tablet, for a sidebar that completes the record, such as its documents. */
export const NarrowSidebarOnBottom = meta.story({ globals: mobile })

/** On a phone or a tablet, for a sidebar the user needs before the body of the record. */
export const NarrowSidebarOnTop = meta.story({
  args: { sidebarWhenNarrow: 'top' },
  globals: mobile,
})

/** On a phone or a tablet, for a sidebar the user can do without or reaches another way. */
export const NarrowSidebarHidden = meta.story({
  args: { sidebarWhenNarrow: 'hidden' },
  globals: mobile,
})
