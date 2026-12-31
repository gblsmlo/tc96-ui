import { ArrowBendUpLeftIcon, ArrowUpIcon, AtIcon } from '@phosphor-icons/react'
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
} from '@tc96/patterns'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { type Ref, useRef, useState } from 'react'
import preview from '../../../../.storybook/preview'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import {
  activityEntries,
  activityMentions,
  activityNow,
  activityPeople,
  activitySchema,
  activityViewer,
} from './fixtures/record-group-activity-1.ts'

/** One part of a record as a titled group: its values, its people, its files or what is linked to it. */
const meta = preview.meta({
  component: ActivityFeed,
  decorators: [inRecordGroupCanvas],
  parameters: { controls: { include: ['variant'] }, layout: 'padded' },
  title: 'Blocks/Records/Record Group',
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

/** For the comments, the changes and the emails of a record in one feed, with an answer inside its thread. */
export const RecordGroupActivity1 = meta.story({
  args: {
    entries: activityEntries,
    foldUpdates: true,
    now: activityNow,
    people: activityPeople,
    schema: activitySchema,
    timeZone: 'America/Sao_Paulo',
    variant: 'card',
    viewerId: activityViewer.id,
  },
  name: 'RecordGroupActivity1',
  render: function Render(args) {
    const [entries, setEntries] = useState(args.entries)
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
      <ActivityFeed
        {...args}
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
        entries={view.sort === 'oldest' ? [...filtered].reverse() : filtered}
        entryActions={(entry) =>
          entry.kind === 'comment' && entries.some(({ id }) => id === entry.id)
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
      />
    )
  },
})
