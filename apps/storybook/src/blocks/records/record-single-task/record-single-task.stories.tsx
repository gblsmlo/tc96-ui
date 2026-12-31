import { ArrowBendUpLeftIcon, ArrowUpIcon, AtIcon } from '@phosphor-icons/react'
import { getInitials } from '@tc96/core/helpers/initials'
import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import {
  type ActivityCommentEntry,
  ActivityComposer,
  ActivityFeed,
  ActivityItem,
  type ActivityValue,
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
  getComposerText,
  RecordGroupView,
  RecordProperties,
  SingleShell,
  SingleShellSections,
  useComposerContext,
} from '@tc96/patterns'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { Separator } from '@tc96/primitives/separator'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { type Ref, useRef, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  activityEntries,
  activityMentions,
  activityNow,
  activityPeople,
  activitySchema,
  activitySeenAt,
  activityViewer,
  documentsItems,
  documentsSchema,
  recordSchema,
  recordValue,
  subtasks,
  taskDescription,
  taskIcons,
  taskOptions,
  taskProperties,
  taskSchema,
  taskTitle,
} from './fixtures/record-single-task-1.ts'

/** The whole page of one record: its properties, what waits for the person, the activity and, at the side, what is linked to it. */
const meta = preview.meta({
  component: SingleShell,
  decorators: [
    (Story) => (
      <Stack className="h-dvh" gap="0" render={<main />}>
        <ScrollArea className="min-h-0 flex-1">
          <Story />
        </ScrollArea>
      </Stack>
    ),
  ],
  parameters: {
    controls: { disable: true },
    layout: 'fullscreen',
  },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Single',
})

function TaskProperties() {
  const [value, setValue] = useState(taskProperties)
  return (
    <RecordProperties
      ariaLabel={recordSingleLabels.properties}
      onValueChange={setValue}
      options={taskOptions}
      schema={taskSchema}
      timeZone="America/Sao_Paulo"
      value={value}
    />
  )
}

function TaskSteps() {
  const [items, setItems] = useState<readonly ChecklistItem[]>(subtasks)
  const [newItemTitle, setNewItemTitle] = useState('')
  const change = (id: string, next: Partial<ChecklistItem>) =>
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, ...next } : item)),
    )
  return (
    <ChecklistGroup
      ariaLabel="Subtarefas"
      chevron="start"
      density="sm"
      items={items}
      newItemTitle={newItemTitle}
      onCreate={(title, completed) => {
        setItems((current) => [
          ...current,
          { id: `subtask-${current.length + 1}`, completed, title },
        ])
        setNewItemTitle('')
      }}
      onItemCompletionChange={(id, completed) => change(id, { completed })}
      onItemDelete={(id) =>
        setItems((current) => current.filter((item) => item.id !== id))
      }
      onItemMove={(id, target) =>
        setItems((current) => {
          const moving = current.filter((item) => item.id === id)
          const rest = current.filter((item) => item.id !== id)
          return [...rest.slice(0, target), ...moving, ...rest.slice(target)]
        })
      }
      onItemRename={(id, title) => change(id, { title })}
      onNewItemTitleChange={setNewItemTitle}
      timeZone="America/Sao_Paulo"
      title="Subtarefas"
    />
  )
}

const focusField = (field: HTMLDivElement | null) => field?.focus()

function MentionButton() {
  const { insertTrigger } = useComposerContext()
  return (
    <Button
      aria-label={recordSingleLabels.mention}
      onClick={() => insertTrigger('@')}
      size="icon-sm"
      variant="ghost"
    >
      <AtIcon aria-hidden="true" />
    </Button>
  )
}

interface CommentFieldProps {
  inputRef?: Ref<HTMLDivElement>
  label: string
  onSend: (body: string) => void
  placeholder: string
}

function CommentField({
  inputRef,
  label,
  onSend,
  placeholder,
}: Readonly<CommentFieldProps>) {
  const [draft, setDraft] = useState<ComposerValue>([])
  return (
    <Composer
      onSubmit={(value) => {
        const body = getComposerText(value).trim()
        if (!body) return
        setDraft([])
        onSend(body)
      }}
      onValueChange={setDraft}
      triggers={[{ character: '@', items: activityMentions }]}
      value={draft}
    >
      <ComposerInput
        aria-label={label}
        placeholder={placeholder}
        ref={inputRef}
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
          <MentionButton />
        </ComposerActionGroup>
        <ComposerActionGroup align="end">
          <ComposerSubmit
            render={
              <Button aria-label={recordSingleLabels.commentSubmit} size="icon">
                <ArrowUpIcon aria-hidden="true" />
              </Button>
            }
          />
        </ComposerActionGroup>
      </ComposerActions>
    </Composer>
  )
}

const written = (id: string, body: string): ActivityCommentEntry => ({
  id,
  actor: activityViewer,
  at: activityNow.toISOString(),
  body,
  kind: 'comment',
})

function RecordActivity() {
  const [entries, setEntries] = useState(activityEntries)
  const [readIds, setReadIds] = useState<readonly string[]>([])
  const [seenAt, setSeenAt] = useState(activitySeenAt)
  const [view, setView] = useState<ActivityValue>(
    defaultActivityValue(activitySchema),
  )
  const [replyingTo, setReplyingTo] = useState<string>()
  const replyTrigger = useRef<HTMLElement>(null)
  const { actor: actors = [], kind: kinds = [] } = view.filters
  const shown = entries.filter(
    (entry) =>
      (kinds.length === 0 || kinds.includes(entry.kind)) &&
      (actors.length === 0 ||
        ('actor' in entry &&
          'id' in entry.actor &&
          actors.includes(entry.actor.id))),
  )

  return (
    <ActivityFeed
      collapsible
      composer={
        <ActivityComposer
          leading={
            <Avatar aria-hidden="true" size="sm">
              <AvatarImage alt="" src={activityViewer.imageUrl} />
              <AvatarFallback>
                {getInitials(activityViewer.label)}
              </AvatarFallback>
            </Avatar>
          }
        >
          <CommentField
            label={recordSingleLabels.comment}
            onSend={(body) =>
              setEntries((current) => [
                written(`comment-${current.length + 1}`, body),
                ...current,
              ])
            }
            placeholder={recordSingleLabels.commentPlaceholder}
          />
        </ActivityComposer>
      }
      defaultOpen={false}
      footer={
        <Button size="sm" variant="secondary">
          {recordSingleLabels.loadMore}
        </Button>
      }
      entries={view.sort === 'oldest' ? [...shown].reverse() : shown}
      entryActions={(entry) =>
        entry.kind === 'comment' && entries.some(({ id }) => id === entry.id)
          ? [
              {
                id: 'reply',
                icon: ArrowBendUpLeftIcon,
                label: recordSingleLabels.replyTo(entry.actor.label),
              },
            ]
          : undefined
      }
      now={activityNow}
      onEntryAction={(entry, _actionId, { trigger }) => {
        replyTrigger.current = trigger
        setReplyingTo(entry.id)
      }}
      onMarkEntryRead={({ id }) => setReadIds((current) => [...current, id])}
      onMarkRead={() => setSeenAt(activityNow.toISOString())}
      onValueChange={setView}
      people={activityPeople}
      readIds={readIds}
      renderReply={(comment) =>
        replyingTo === comment.id ? (
          <ActivityItem kind="comment" person={activityViewer}>
            <CommentField
              inputRef={focusField}
              label={recordSingleLabels.replyTo(comment.actor.label)}
              onSend={(body) => {
                setEntries((current) =>
                  current.map((entry) =>
                    entry.id === comment.id && entry.kind === 'comment'
                      ? {
                          ...entry,
                          replies: [
                            ...(entry.replies ?? []),
                            {
                              ...written(
                                `${entry.id}-${(entry.replies?.length ?? 0) + 1}`,
                                body,
                              ),
                              verb: 'respondeu',
                            },
                          ],
                        }
                      : entry,
                  ),
                )
                replyTrigger.current?.focus()
                setReplyingTo(undefined)
              }}
              placeholder={recordSingleLabels.replyPlaceholder}
            />
          </ActivityItem>
        ) : undefined
      }
      schema={activitySchema}
      seenAt={seenAt}
      timeZone="America/Sao_Paulo"
      value={view}
      viewerId={activityViewer.id}
    />
  )
}

/** For one task: what it asks for, its steps, its files and what the team said about it. */
export const RecordSingleTask1 = meta.story({
  args: {
    'aria-label': taskTitle,
    children: (
      <>
        <TaskProperties />
        <Separator />
        <Text leading="relaxed" render={<p />}>
          {taskDescription}
        </Text>
        <SingleShellSections>
          <TaskSteps />
          <RecordActivity />
        </SingleShellSections>
      </>
    ),
    header: (
      <Text
        family="heading"
        render={<h1 />}
        size="2xl"
        tracking="tight"
        weight="semibold"
      >
        {taskTitle}
      </Text>
    ),
    sidebar: (
      <>
        <RecordGroupView
          icons={taskIcons}
          onAdd={fn()}
          onItemOpen={fn()}
          schema={documentsSchema}
          value={documentsItems}
          variant="card"
        />
        <RecordGroupView
          defaultOpen={false}
          schema={recordSchema}
          timeZone="America/Sao_Paulo"
          value={recordValue}
          variant="card"
        />
      </>
    ),
  },
  name: 'RecordSingleTask1',
})
