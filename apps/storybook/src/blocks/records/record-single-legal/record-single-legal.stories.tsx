import {
  ArrowBendUpLeftIcon,
  ArrowUpIcon,
  AtIcon,
  DotsThreeIcon,
  PlusIcon,
} from '@phosphor-icons/react'
import type { Icon } from '@phosphor-icons/react'
import { getInitials } from '@tc96/core/helpers/initials'
import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import {
  recordSingleLegal1Labels,
  recordSingleLegal2Labels,
  recordSingleLegal2Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-single-legal'
import {
  type ActivityCommentEntry,
  ActivityComposer,
  type ActivityDefinition,
  type ActivityEntry,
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
  RecordDialogForm,
  RecordGroupAction,
  RecordGroupActionMenu,
  RecordGroupMetric,
  RecordGroupMetrics,
  RecordGroupView,
  RecordProperties,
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
  activityMentions,
  activityNow,
  activityPeople,
  activityViewer,
  documentsSchema,
  recordOptions,
  recordSchema,
} from './fixtures/legal-page.ts'
import {
  lawsuitActivityEntries,
  lawsuitActivitySchema,
  lawsuitActivitySeenAt,
  lawsuitAttentionItems,
  lawsuitAttentionSchema,
  lawsuitCourtSchema,
  lawsuitCourtValue,
  lawsuitDescription,
  lawsuitDocumentsItems,
  lawsuitIcons,
  lawsuitMoneySchema,
  lawsuitMoneyValue,
  lawsuitOptions,
  lawsuitPartiesItems,
  lawsuitPartiesSchema,
  lawsuitProperties,
  lawsuitRecordValue,
  lawsuitSchema,
  lawsuitTitle,
  publicationDecisions,
  publicationSchema,
  publicationText,
} from './fixtures/record-single-legal-1.ts'
import {
  legalCaseActivityEntries,
  legalCaseActivitySchema,
  legalCaseActivitySeenAt,
  legalCaseAssociationsItems,
  legalCaseAssociationsSchema,
  legalCaseAttentionItems,
  legalCaseAttentionSchema,
  legalCaseDescription,
  legalCaseDocumentsItems,
  legalCaseFeesMetrics,
  legalCaseIcons,
  legalCaseMoreActions,
  legalCaseOptions,
  legalCaseProperties,
  legalCaseRecordValue,
  legalCaseSchema,
  legalCaseTitle,
} from './fixtures/record-single-legal-2.ts'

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
    docs: { source: { inlineLimit: 600 } },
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

function CaseTitle() {
  const [title, setTitle] = useState(legalCaseTitle)
  return (
    <Text
      className="min-w-0 flex-1"
      family="heading"
      onKeyDown={blurOnEnter}
      render={
        <h1>
          <EditableText
            ariaLabel={recordSingleLegal2Labels.title}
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

function LawsuitProperties() {
  const [value, setValue] = useState(lawsuitProperties)
  return (
    <RecordProperties
      ariaLabel={recordSingleLabels.properties}
      icons={lawsuitIcons}
      onValueChange={setValue}
      options={lawsuitOptions}
      schema={lawsuitSchema}
      timeZone="America/Sao_Paulo"
      value={value}
    />
  )
}

function CaseProperties() {
  const [value, setValue] = useState(legalCaseProperties)
  return (
    <RecordProperties
      ariaLabel={recordSingleLabels.properties}
      icons={legalCaseIcons}
      onValueChange={setValue}
      options={legalCaseOptions}
      schema={legalCaseSchema}
      timeZone="America/Sao_Paulo"
      value={value}
    />
  )
}

function LawsuitCourt() {
  const [value, setValue] = useState(lawsuitCourtValue)
  return (
    <RecordGroupView
      icons={lawsuitIcons}
      onValueChange={setValue}
      schema={lawsuitCourtSchema}
      value={value}
      variant="card"
    />
  )
}

const closedCount = 3

function LawsuitDocuments({
  onAdd,
  onItemOpen,
}: Readonly<{ onAdd: () => void; onItemOpen: () => void }>) {
  const [expanded, setExpanded] = useState(false)
  return (
    <RecordGroupView
      count={lawsuitDocumentsItems.length}
      defaultOpen={false}
      footer={
        expanded ? undefined : (
          <Button
            onClick={() => setExpanded(true)}
            size="sm"
            variant="secondary"
          >
            {recordSingleLegal1Labels.viewAll}
          </Button>
        )
      }
      icons={lawsuitIcons}
      onAdd={onAdd}
      onItemOpen={onItemOpen}
      schema={documentsSchema}
      value={
        expanded
          ? lawsuitDocumentsItems
          : lawsuitDocumentsItems.slice(0, closedCount)
      }
      variant="card"
    />
  )
}

const feesTexts = recordSingleLegal2Texts.groups.fees

function CaseFees({ onAdd }: Readonly<{ onAdd: () => void }>) {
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
        {legalCaseFeesMetrics.map(({ id, ...metric }) => (
          <RecordGroupMetric iconVariant="frame" key={id} {...metric} />
        ))}
      </RecordGroupMetrics>
    </Widget>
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

interface RecordActivityProps {
  decided?: boolean
  decisions?: readonly { icon: Icon; id: string; label: string }[]
  icons?: Readonly<Record<string, Icon>>
  onDecide?: () => void
  entries: readonly ActivityEntry[]
  hasMore?: boolean
  schema: ActivityDefinition
  seenAt: string
}

function RecordActivity({
  decided = false,
  decisions,
  icons,
  onDecide,
  entries: initialEntries,
  hasMore = false,
  schema,
  seenAt: lastVisit,
}: Readonly<RecordActivityProps>) {
  const [entries, setEntries] = useState(initialEntries)
  const [readIds, setReadIds] = useState<readonly string[]>([])
  const [seenAt, setSeenAt] = useState(lastVisit)
  const [view, setView] = useState<ActivityValue>(defaultActivityValue(schema))
  const [replyingTo, setReplyingTo] = useState<string>()
  const replyTrigger = useRef<HTMLElement>(null)
  const { actor: actors = [], kind: kinds = [] } = view.filters
  const shown = entries
    .filter(
      (entry) =>
        (kinds.length === 0 || kinds.includes(entry.kind)) &&
        (actors.length === 0 ||
          ('actor' in entry &&
            'id' in entry.actor &&
            actors.includes(entry.actor.id))),
    )
    .map((entry) =>
      decided && entry.kind === 'connector' && entry.state === 'undecided'
        ? { ...entry, state: 'decided' }
        : entry,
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
        hasMore ? (
          <Button size="sm" variant="secondary">
            {recordSingleLabels.loadMore}
          </Button>
        ) : undefined
      }
      entries={view.sort === 'oldest' ? [...shown].reverse() : shown}
      entryActions={(entry) => {
        if (entry.kind === 'connector' && entry.state === 'undecided')
          return decisions
        return entry.kind === 'comment' &&
          entries.some(({ id }) => id === entry.id)
          ? [
              {
                id: 'reply',
                icon: ArrowBendUpLeftIcon,
                label: recordSingleLabels.replyTo(entry.actor.label),
              },
            ]
          : undefined
      }}
      icons={icons}
      now={activityNow}
      onEntryAction={(entry, _actionId, { trigger }) => {
        if (entry.kind !== 'comment') {
          trigger
            ?.closest<HTMLElement>('[data-slot=activity]')
            ?.focus({ preventScroll: true })
          onDecide?.()
          return
        }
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
      schema={schema}
      seenAt={seenAt}
      timeZone="America/Sao_Paulo"
      value={view}
      viewerId={activityViewer.id}
    />
  )
}

function LawsuitWork() {
  const [decided, setDecided] = useState(false)
  const [reading, setReading] = useState(false)
  const attention = lawsuitAttentionItems.filter(
    ({ id }) => id !== 'activity' || !decided,
  )
  return (
    <>
      <SingleShellSections>
        <RecordGroupView
          chevron="start"
          count={recordSingleLegal1Labels.attentionCount(attention.length)}
          icons={lawsuitIcons}
          onItemAction={(id, action) => {
            if (id !== 'activity') return
            if (action === 'activity-open') setReading(true)
            else setDecided(true)
          }}
          onItemOpen={(id) => setReading(id === 'activity')}
          schema={lawsuitAttentionSchema}
          value={attention}
        />
        <RecordActivity
          decided={decided}
          decisions={publicationDecisions}
          entries={lawsuitActivityEntries}
          hasMore
          icons={lawsuitIcons}
          onDecide={() => setDecided(true)}
          schema={lawsuitActivitySchema}
          seenAt={lawsuitActivitySeenAt}
        />
      </SingleShellSections>
      <RecordDialogForm
        onCreate={() => setDecided(true)}
        onOpenChange={setReading}
        open={reading}
        schema={publicationSchema}
        submitOnModEnter={false}
        variant="plain"
      >
        <Text
          className="whitespace-pre-line"
          leading="relaxed"
          render={<p />}
          size="sm"
        >
          {publicationText}
        </Text>
      </RecordDialogForm>
    </>
  )
}

/** For one lawsuit: what the court published, what waits for a decision, its parties and its money. */
export const RecordSingleLegal1 = meta.story({
  args: {
    'aria-label': lawsuitTitle,
    children: (
      <>
        <LawsuitProperties />
        <Separator />
        <Text leading="relaxed" render={<p />}>
          {lawsuitDescription}
        </Text>
        <LawsuitWork />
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
        {lawsuitTitle}
      </Text>
    ),
    sidebar: (
      <>
        <LawsuitDocuments onAdd={fn()} onItemOpen={fn()} />
        <RecordGroupView
          defaultOpen={false}
          schema={lawsuitMoneySchema}
          value={lawsuitMoneyValue}
          variant="card"
        />
        <RecordGroupView
          icons={lawsuitIcons}
          onAdd={fn()}
          onItemOpen={fn()}
          schema={lawsuitPartiesSchema}
          value={lawsuitPartiesItems}
          variant="card"
        />
        <LawsuitCourt />
        <RecordGroupView
          defaultOpen={false}
          schema={recordSchema}
          timeZone="America/Sao_Paulo"
          value={lawsuitRecordValue}
          variant="card"
        />
      </>
    ),
  },
  name: 'RecordSingleLegal1',
})

/** For one case of a client: its phase, its fees, and the lawsuit and the contract it is linked to. */
export const RecordSingleLegal2 = meta.story({
  args: {
    'aria-label': legalCaseTitle,
    children: (
      <>
        <CaseProperties />
        <Separator />
        <Text leading="relaxed" render={<p />}>
          {legalCaseDescription}
        </Text>
        <SingleShellSections>
          <RecordGroupView
            chevron="start"
            count={recordSingleLegal2Labels.attentionCount(1)}
            icons={legalCaseIcons}
            onItemAction={fn()}
            onItemOpen={fn()}
            schema={legalCaseAttentionSchema}
            value={legalCaseAttentionItems}
          />
          <div className="@4xl/page-frame:hidden">
            <CaseFees onAdd={fn()} />
          </div>
          <RecordActivity
            entries={legalCaseActivityEntries}
            schema={legalCaseActivitySchema}
            seenAt={legalCaseActivitySeenAt}
          />
        </SingleShellSections>
      </>
    ),
    header: (
      <Stack align="start" direction="row" gap="3">
        <CaseTitle />
        <RecordGroupActionMenu
          icon={DotsThreeIcon}
          items={legalCaseMoreActions}
          label={recordSingleLegal2Labels.moreActions}
          onSelect={fn()}
        />
      </Stack>
    ),
    sidebar: (
      <>
        <div className="hidden @4xl/page-frame:block">
          <CaseFees onAdd={fn()} />
        </div>
        <RecordGroupView
          icons={legalCaseIcons}
          onAdd={fn()}
          onItemOpen={fn()}
          schema={legalCaseAssociationsSchema}
          value={legalCaseAssociationsItems}
          variant="card"
        />
        <RecordGroupView
          defaultOpen={false}
          icons={legalCaseIcons}
          onAdd={fn()}
          onItemOpen={fn()}
          schema={documentsSchema}
          value={legalCaseDocumentsItems}
          variant="card"
        />
        <RecordGroupView
          defaultOpen={false}
          options={recordOptions}
          schema={recordSchema}
          timeZone="America/Sao_Paulo"
          value={legalCaseRecordValue}
          variant="card"
        />
      </>
    ),
  },
  name: 'RecordSingleLegal2',
})
