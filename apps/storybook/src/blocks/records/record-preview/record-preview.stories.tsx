import {
  ArrowBendUpLeftIcon,
  ArrowUpIcon,
  AtIcon,
  FileTextIcon,
} from '@phosphor-icons/react'
import { getInitials } from '@tc96/core/helpers/initials'
import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import {
  type ActivityCommentEntry,
  ActivityComposer,
  ActivityFeed,
  ActivityItem,
  type ActivityValue,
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
  useComposerContext,
  RecordPreviewCover,
  RecordPreviewView,
} from '@tc96/patterns'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { type Ref, useRef, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  activityEntries,
  activityMentions,
  activityNow,
  activityPeople,
  activitySchema,
  activityViewer,
} from './fixtures/record-preview-2.ts'
import {
  documentPreviewSchema,
  documentThumbnail,
  recordGroupOptions,
  recordValue,
  taskPreviewSchema,
  taskTabsIcons,
  taskTabsPreviewSchema,
} from './fixtures/record-previews.ts'

/** The quick view of a row in a sheet at the side: the groups of the record, edited without leaving the list. */
const meta = preview.meta({
  component: RecordPreviewView,
  parameters: {
    controls: { include: ['status', 'variant'] },
    layout: 'centered',
  },
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(args.value)
    return (
      <RecordPreviewView
        {...args}
        onValueChange={(next, details) => {
          setValue(next)
          onValueChange?.(next, details)
        }}
        value={value}
      />
    )
  },
  title: 'Blocks/Records/Record Preview',
})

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

/** For a record that fits in one column, with its groups stacked. */
export const RecordPreview1 = meta.story({
  args: {
    description: 'Recurso ordinário contra a sentença da 2ª Vara do Trabalho.',
    groups: recordGroupOptions,
    onExpand: fn(),
    onOpenChange: fn(),
    onValueChange: fn(),
    open: true,
    schema: taskPreviewSchema,
    timeZone: 'America/Sao_Paulo',
    title: 'Protocolar recurso ordinário',
    value: recordValue,
  },
  name: 'RecordPreview1',
})

/** For a record with a conversation, with its groups and its activity in tabs. */
export const RecordPreview2 = meta.story({
  args: {
    description: 'Recurso ordinário contra a sentença da 2ª Vara do Trabalho.',
    groups: recordGroupOptions,
    icons: taskTabsIcons,
    onExpand: fn(),
    onOpenChange: fn(),
    onValueChange: fn(),
    open: true,
    schema: taskTabsPreviewSchema,
    onTabChange: fn(),
    timeZone: 'America/Sao_Paulo',
    title: 'Protocolar recurso ordinário',
    value: recordValue,
  },
  name: 'RecordPreview2',
  parameters: { docs: { source: { inlineLimit: 500 } } },
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(args.value)
    const [entries, setEntries] = useState(activityEntries)
    const [view, setView] = useState<ActivityValue>(
      defaultActivityValue(activitySchema),
    )
    const [replyingTo, setReplyingTo] = useState<string>()
    const replyTrigger = useRef<HTMLElement>(null)
    const { actor: actors = [], kind: kinds = [] } = view.filters
    const filtered = entries.filter(
      (entry) =>
        (kinds.length === 0 || kinds.includes(entry.kind)) &&
        (actors.length === 0 ||
          ('actor' in entry &&
            'id' in entry.actor &&
            actors.includes(entry.actor.id))),
    )
    const write = (id: string, body: string): ActivityCommentEntry => ({
      id,
      actor: activityViewer,
      at: activityNow.toISOString(),
      body,
      kind: 'comment',
    })

    return (
      <RecordPreviewView
        {...args}
        onValueChange={(next, details) => {
          setValue(next)
          onValueChange?.(next, details)
        }}
        slots={{
          activity: (
            <ActivityFeed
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
                        write(`comment-${current.length + 1}`, body),
                        ...current,
                      ])
                    }
                    placeholder={recordSingleLabels.commentPlaceholder}
                  />
                </ActivityComposer>
              }
              entries={
                view.sort === 'oldest' ? [...filtered].reverse() : filtered
              }
              entryActions={(entry) =>
                entry.kind === 'comment' &&
                entries.some(({ id }) => id === entry.id)
                  ? [
                      {
                        icon: ArrowBendUpLeftIcon,
                        id: 'reply',
                        label: recordSingleLabels.replyTo(entry.actor.label),
                      },
                    ]
                  : undefined
              }
              onEntryAction={(entry, _actionId, { trigger }) => {
                replyTrigger.current = trigger
                setReplyingTo(entry.id)
              }}
              onValueChange={setView}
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
                                      ...write(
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
              value={view}

              foldUpdates
              now={activityNow}
              people={activityPeople}
              schema={activitySchema}
              timeZone="America/Sao_Paulo"
              variant="card"
              viewerId={activityViewer.id}
            />
          ),
        }}
        value={value}
      />
    )
  },
})

/** For a file, with its first page above the groups. */
export const RecordPreview3 = meta.story({
  args: {
    description: 'PDF, 12 páginas',
    groups: recordGroupOptions,
    onExpand: fn(),
    onOpenChange: fn(),
    onValueChange: fn(),
    open: true,
    schema: documentPreviewSchema,
    slots: {
      cover: (
        <RecordPreviewCover
          alt="Primeira página do contrato de honorários"
          className="aspect-[160/63] h-auto"
          fallback={
            <FileTextIcon
              aria-hidden
              className="size-10 text-muted-foreground"
            />
          }
          src={documentThumbnail}
        />
      ),
    },
    timeZone: 'America/Sao_Paulo',
    title: 'Contrato de honorários.pdf',
    value: recordValue,
  },
  name: 'RecordPreview3',
})
