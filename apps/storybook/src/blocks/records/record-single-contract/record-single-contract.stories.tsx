import {
  ArrowBendUpLeftIcon,
  ArrowUpIcon,
  AtIcon,
  DotsThreeIcon,
  PlusIcon,
} from '@phosphor-icons/react'
import { getInitials } from '@tc96/core/helpers/initials'
import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import {
  recordSingleContract1Labels,
  recordSingleContract1Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-single-contract'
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
  EditableText,
  getComposerText,
  RecordGroupAction,
  RecordGroupActionMenu,
  RecordGroupMetric,
  RecordGroupMetrics,
  RecordGroupView,
  RecordProperties,
  RichTextEditor,
  SingleShell,
  SingleShellSections,
  useComposerContext,
  Widget,
} from '@tc96/patterns'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { Separator } from '@tc96/primitives/separator'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { type KeyboardEvent, type Ref, useRef, useState } from 'react'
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
  associationsItems,
  associationsSchema,
  attentionItems,
  attentionSchema,
  contractIcons,
  contractNotes,
  contractOptions,
  contractProperties,
  contractSchema,
  contractTitle,
  costsItems,
  costsSchema,
  feesMetrics,
  installmentsItems,
  installmentsSchema,
  moreActions,
  recordOptions,
  recordSchema,
  recordValue,
} from './fixtures/record-single-contract-1.ts'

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
    docs: { source: { inlineLimit: 700 } },
    layout: 'fullscreen',
  },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Single',
})

const blurOnEnter = (event: KeyboardEvent<HTMLElement>) => {
  if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
  event.preventDefault()
  if (event.target instanceof HTMLElement) event.target.blur()
}

function ContractTitle() {
  const [title, setTitle] = useState(contractTitle)
  return (
    <Text
      className="min-w-0 flex-1"
      family="heading"
      onKeyDown={blurOnEnter}
      render={
        <h1>
          <EditableText
            ariaLabel={recordSingleContract1Labels.title}
            multiline
            onCommit={(next) => next && setTitle(next)}
            revertWhenEmpty
            size="lg"
            value={title}
          />
        </h1>
      }
      size="2xl"
      tracking="tight"
      weight="semibold"
    />
  )
}

function ContractProperties() {
  const [value, setValue] = useState(contractProperties)
  return (
    <RecordProperties
      ariaLabel={recordSingleLabels.properties}
      icons={contractIcons}
      onValueChange={setValue}
      options={contractOptions}
      schema={contractSchema}
      timeZone="America/Sao_Paulo"
      value={value}
    />
  )
}

const feesTexts = recordSingleContract1Texts.groups.fees

function ContractFees({ onAdd }: Readonly<{ onAdd: () => void }>) {
  return (
    <Widget
      action={
        <RecordGroupAction
          icon={PlusIcon}
          label={feesTexts.labels.add}
          onClick={onAdd}
        />
      }
      density="compact"
      title={feesTexts.title}
    >
      <RecordGroupMetrics>
        {feesMetrics.map(({ id, ...metric }) => (
          <RecordGroupMetric iconVariant="frame" key={id} {...metric} />
        ))}
      </RecordGroupMetrics>
    </Widget>
  )
}

function ContractCosts({ onAdd }: Readonly<{ onAdd: () => void }>) {
  const [items, setItems] = useState(costsItems)
  return (
    <RecordGroupView
      icons={contractIcons}
      onAdd={onAdd}
      onItemAction={(id, action, value) => {
        if (value === undefined) return
        setItems((current) =>
          current.map((item) =>
            item.id === id
              ? { ...item, actionValues: { [action]: value } }
              : item,
          ),
        )
      }}
      schema={costsSchema}
      value={items}
      variant="card"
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

/** For one contract: what was agreed, what was paid and what it is linked to. */
export const RecordSingleContract1 = meta.story({
  args: {
    'aria-label': contractTitle,
    children: (
      <>
        <ContractProperties />
        <Separator />
        <RichTextEditor
          aria-label={recordSingleContract1Labels.notes}
          defaultValue={contractNotes}
          onValueChange={fn()}
          placeholder={recordSingleContract1Labels.notesPlaceholder}
        />
        <SingleShellSections>
          <RecordGroupView
            chevron="start"
            count={recordSingleContract1Labels.attentionCount(1)}
            icons={contractIcons}
            onItemAction={fn()}
            onItemOpen={fn()}
            schema={attentionSchema}
            value={attentionItems}
          />
          <div className="@4xl/page-frame:hidden">
            <ContractFees onAdd={fn()} />
          </div>
          <RecordActivity />
        </SingleShellSections>
      </>
    ),
    header: (
      <Stack align="start" direction="row" gap="3">
        <ContractTitle />
        <RecordGroupActionMenu
          icon={DotsThreeIcon}
          items={moreActions}
          label={recordSingleContract1Labels.moreActions}
          onSelect={fn()}
        />
      </Stack>
    ),
    sidebar: (
      <>
        <div className="hidden @4xl/page-frame:block">
          <ContractFees onAdd={fn()} />
        </div>
        <ContractCosts onAdd={fn()} />
        <RecordGroupView
          defaultOpen={false}
          icons={contractIcons}
          onItemAction={fn()}
          onItemOpen={fn()}
          schema={installmentsSchema}
          value={installmentsItems}
          variant="card"
        />
        <RecordGroupView
          icons={contractIcons}
          onAdd={fn()}
          onItemOpen={fn()}
          schema={associationsSchema}
          value={associationsItems}
          variant="card"
        />
        <RecordGroupView
          defaultOpen={false}
          options={recordOptions}
          schema={recordSchema}
          timeZone="America/Sao_Paulo"
          value={recordValue}
          variant="card"
        />
      </>
    ),
  },
  name: 'RecordSingleContract1',
})
