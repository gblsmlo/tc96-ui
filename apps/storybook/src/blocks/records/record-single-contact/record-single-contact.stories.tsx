import {
  ArrowBendUpLeftIcon,
  ArrowSquareOutIcon,
  ArrowUpIcon,
  AtIcon,
  ChatCircleIcon,
  FunnelSimpleIcon,
} from '@phosphor-icons/react'
import { getInitials } from '@tc96/core/helpers/initials'
import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import {
  recordSingleContact1Labels,
  recordSingleContact2Labels,
} from '@tc96/locales/pt-BR/blocks/records/record-single-contact'
import { crmWidget8Labels } from '@tc96/locales/pt-BR/blocks/widgets/crm-widget'
import {
  type ActivityCommentEntry,
  ActivityComposer,
  type ActivityEntry,
  ActivityFeed,
  ActivityItem,
  type ActivityValue,
  Amount,
  BarChart,
  ChartLegend,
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
  List,
  RecordGroupView,
  RecordProperties,
  RecordPropertyValue,
  RichTextEditor,
  SingleShell,
  SingleShellSections,
  StatList,
  useComposerContext,
  Widget,
} from '@tc96/patterns'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { useVocabulary } from '@tc96/primitives/lib/locale'
import {
  Menu,
  MenuCheckboxItem,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { Separator } from '@tc96/primitives/separator'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { Badge } from '@tc96/primitives/badge'
import {
  type KeyboardEvent,
  type ReactNode,
  type Ref,
  useRef,
  useState,
} from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  activityMentions,
  activityNow,
  activityPeople,
  activitySchema,
  activitySeenAt,
  activityViewer,
  addressSchema,
  attentionItems,
  attentionSchema,
  documentsSchema,
  recordSchema,
  relationshipStats,
} from './fixtures/contact-page.tsx'
import {
  personActivityEntries,
  personAddressValue,
  personCampaignsItems,
  personCampaignsSchema,
  personCompanies,
  personDeals,
  personDocumentsItems,
  personIcons,
  personInteractions,
  personNotes,
  personOptions,
  personProperties,
  personRecordValue,
  personSchema,
  personTitle,
} from './fixtures/record-single-contact-1.ts'
import {
  companyActivityEntries,
  companyAddressValue,
  companyAssociationsItems,
  companyAssociationsSchema,
  companyDeals,
  companyDocumentsItems,
  companyIcons,
  companyInteractions,
  companyLeadsItems,
  companyLeadsSchema,
  companyNotes,
  companyOptions,
  companyProperties,
  companyRecordValue,
  companySchema,
  companyTitle,
} from './fixtures/record-single-contact-2.ts'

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
    docs: { source: { inlineLimit: 500 } },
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

function PersonTitle() {
  const [title, setTitle] = useState(personTitle)
  return (
    <Text
      family="heading"
      onKeyDown={blurOnEnter}
      render={
        <h1>
          <EditableText
            ariaLabel={recordSingleContact1Labels.title}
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

function CompanyTitle() {
  const [title, setTitle] = useState(companyTitle)
  return (
    <Text
      family="heading"
      onKeyDown={blurOnEnter}
      render={
        <h1>
          <EditableText
            ariaLabel={recordSingleContact2Labels.title}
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

function PersonProperties() {
  const [value, setValue] = useState(personProperties)
  const company = personCompanies.find((item) => item.value === value.company)
  return (
    <RecordProperties
      ariaLabel={recordSingleContact1Labels.properties}
      icons={personIcons}
      onValueChange={setValue}
      options={personOptions}
      render={{
        company: ({ onValueChange, property, value: chosen }) => (
          <Stack
            align="center"
            className="min-w-0"
            direction="row"
            gap="0"
            render={<span />}
          >
            <RecordPropertyValue
              icons={personIcons}
              onValueChange={onValueChange}
              options={personCompanies}
              property={property}
              value={chosen}
              variant="plain"
            />
            {company ? (
              <a
                aria-label={recordSingleContact1Labels.openCompany(
                  company.label,
                )}
                className="flex h-full shrink-0 cursor-pointer items-center px-1.5 opacity-80 transition-opacity hover:opacity-100"
                href={company.href}
                rel="noreferrer"
                target="_blank"
              >
                <ArrowSquareOutIcon aria-hidden className="size-4" />
              </a>
            ) : null}
          </Stack>
        ),
      }}
      schema={personSchema}
      timeZone="America/Sao_Paulo"
      value={value}
    />
  )
}

function CompanyProperties() {
  const [value, setValue] = useState(companyProperties)
  return (
    <RecordProperties
      ariaLabel={recordSingleLabels.properties}
      icons={companyIcons}
      onValueChange={setValue}
      options={companyOptions}
      schema={companySchema}
      timeZone="America/Sao_Paulo"
      value={value}
    />
  )
}

function PersonAddress() {
  const [value, setValue] = useState(personAddressValue)
  return (
    <RecordGroupView
      onValueChange={setValue}
      schema={addressSchema}
      value={value}
      variant="card"
    />
  )
}

function CompanyAddress() {
  const [value, setValue] = useState(companyAddressValue)
  return (
    <RecordGroupView
      onValueChange={setValue}
      schema={addressSchema}
      value={value}
      variant="card"
    />
  )
}

const interactionKinds = [
  { color: 'var(--chart-1)', id: 'calls', label: crmWidget8Labels.calls },
  { color: 'var(--chart-2)', id: 'messages', label: crmWidget8Labels.messages },
  { color: 'var(--chart-3)', id: 'meetings', label: crmWidget8Labels.meetings },
  { color: 'var(--chart-4)', id: 'tasks', label: crmWidget8Labels.tasks },
] as const

type Period = Readonly<
  Record<(typeof interactionKinds)[number]['id'], number> & { label: string }
>

function InteractionFilter({
  onValueChange,
  value,
}: Readonly<{
  onValueChange: (value: readonly string[]) => void
  value: readonly string[]
}>) {
  const { viewSettings } = useVocabulary()
  const filtered = value.length > 0
  return (
    <Menu>
      <MenuTrigger
        render={
          <Button
            aria-label={
              filtered
                ? crmWidget8Labels.activeFilters(value.length)
                : crmWidget8Labels.filter
            }
            size={filtered ? 'sm' : 'icon-sm'}
            variant="ghost"
          />
        }
      >
        <FunnelSimpleIcon aria-hidden="true" />
        {filtered ? <Badge aria-hidden="true">{value.length}</Badge> : null}
      </MenuTrigger>
      <MenuPopup align="end">
        {interactionKinds.map(({ id, label }) => (
          <MenuCheckboxItem
            checked={value.includes(id)}
            key={id}
            onCheckedChange={(checked) =>
              onValueChange(
                checked
                  ? [...value, id]
                  : value.filter((other) => other !== id),
              )
            }
          >
            {label}
          </MenuCheckboxItem>
        ))}
        <MenuSeparator />
        <MenuItem disabled={!filtered} onClick={() => onValueChange([])}>
          {viewSettings.clearFilters}
        </MenuItem>
      </MenuPopup>
    </Menu>
  )
}

interface RelationshipProps {
  items: readonly {
    amount: number
    icon: ReactNode
    id: string
    label: string
  }[]
  onAction: () => void
  periods: readonly Period[]
}

function Relationship({
  items,
  onAction,
  periods,
}: Readonly<RelationshipProps>) {
  const [filter, setFilter] = useState<readonly string[]>([])
  const shown = interactionKinds.filter(
    ({ id }) => filter.length === 0 || filter.includes(id),
  )
  return (
    <Widget
      action={<InteractionFilter onValueChange={setFilter} value={filter} />}
      density="compact"
      labels={crmWidget8Labels}
      title="Relacionamento"
    >
      <Stack gap="3">
        <BarChart
          ariaLabel="Interações por semana"
          data={periods}
          formatValue={String}
          height={160}
          series={shown.map(({ color, id, label }) => ({
            color,
            id,
            label,
            value: (week: Period) => week[id],
          }))}
          showValueAxis={false}
          stacked
          x={(week) => week.label}
        />
        <ChartLegend items={shown} layout="row" />
      </Stack>
      <StatList
        align="center"
        aria-label={crmWidget8Labels.stats}
        stats={relationshipStats}
        variant="muted"
      />
      <Stack
        className="-my-3 divide-y divide-dashed"
        gap="0"
        render={<ul aria-label="Contratos e valores" />}
      >
        {items.map((item) => (
          <li key={item.id}>
            <List
              actions={
                <Text size="sm" weight="medium">
                  <Amount
                    format={{ currency: 'BRL', maximumFractionDigits: 0 }}
                    value={item.amount}
                  />
                </Text>
              }
              className="-mx-3 w-auto"
              icon={item.icon}
              title={
                <Text size="sm" weight="normal">
                  {item.label}
                </Text>
              }
              variant="plain"
            />
          </li>
        ))}
      </Stack>
      <Button onClick={onAction}>
        <ChatCircleIcon />
        {crmWidget8Labels.action}
      </Button>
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
  entries: readonly ActivityEntry[]
}

function RecordActivity({
  entries: initialEntries,
}: Readonly<RecordActivityProps>) {
  const [entries, setEntries] = useState(initialEntries)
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

/** For one person: how to reach them, what is late and how the team talks to them. */
export const RecordSingleContact1 = meta.story({
  args: {
    'aria-label': personTitle,
    children: (
      <>
        <PersonProperties />
        <Separator />
        <RichTextEditor
          aria-label={recordSingleContact1Labels.notes}
          defaultValue={personNotes}
          onValueChange={fn()}
          placeholder={recordSingleContact1Labels.notesPlaceholder}
        />
        <SingleShellSections>
          <RecordGroupView
            chevron="start"
            count={recordSingleContact1Labels.attentionCount(1)}
            icons={personIcons}
            onItemAction={fn()}
            onItemOpen={fn()}
            schema={attentionSchema}
            value={attentionItems}
          />
          <RecordActivity entries={personActivityEntries} />
        </SingleShellSections>
      </>
    ),
    header: <PersonTitle />,
    sidebar: (
      <>
        <Relationship
          items={personDeals}
          onAction={fn()}
          periods={personInteractions}
        />
        <PersonAddress />
        <RecordGroupView
          icons={personIcons}
          onAdd={fn()}
          onItemOpen={fn()}
          schema={personCampaignsSchema}
          value={personCampaignsItems}
          variant="card"
        />
        <RecordGroupView
          defaultOpen={false}
          icons={personIcons}
          onAdd={fn()}
          onItemOpen={fn()}
          schema={documentsSchema}
          value={personDocumentsItems}
          variant="card"
        />
        <RecordGroupView
          defaultOpen={false}
          schema={recordSchema}
          timeZone="America/Sao_Paulo"
          value={personRecordValue}
          variant="card"
        />
      </>
    ),
  },
  name: 'RecordSingleContact1',
})

/** For one company: its people, its leads, what is late and how the team talks to it. */
export const RecordSingleContact2 = meta.story({
  args: {
    'aria-label': companyTitle,
    children: (
      <>
        <CompanyProperties />
        <Separator />
        <RichTextEditor
          aria-label={recordSingleContact2Labels.notes}
          defaultValue={companyNotes}
          onValueChange={fn()}
          placeholder={recordSingleContact2Labels.notesPlaceholder}
        />
        <SingleShellSections>
          <RecordGroupView
            chevron="start"
            count={recordSingleContact2Labels.attentionCount(1)}
            icons={companyIcons}
            onItemAction={fn()}
            onItemOpen={fn()}
            schema={attentionSchema}
            value={attentionItems}
          />
          <RecordGroupView
            chevron="start"
            icons={companyIcons}
            onAdd={fn()}
            onItemOpen={fn()}
            schema={companyLeadsSchema}
            value={companyLeadsItems}
          />
          <RecordActivity entries={companyActivityEntries} />
        </SingleShellSections>
      </>
    ),
    header: <CompanyTitle />,
    sidebar: (
      <>
        <Relationship
          items={companyDeals}
          onAction={fn()}
          periods={companyInteractions}
        />
        <RecordGroupView
          icons={companyIcons}
          onAdd={fn()}
          onItemOpen={fn()}
          schema={companyAssociationsSchema}
          value={companyAssociationsItems}
          variant="card"
        />
        <CompanyAddress />
        <RecordGroupView
          defaultOpen={false}
          icons={companyIcons}
          onAdd={fn()}
          onItemOpen={fn()}
          schema={documentsSchema}
          value={companyDocumentsItems}
          variant="card"
        />
        <RecordGroupView
          defaultOpen={false}
          schema={recordSchema}
          timeZone="America/Sao_Paulo"
          value={companyRecordValue}
          variant="card"
        />
      </>
    ),
  },
  name: 'RecordSingleContact2',
})
