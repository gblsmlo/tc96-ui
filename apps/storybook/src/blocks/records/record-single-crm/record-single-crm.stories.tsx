import {
  ArrowBendUpLeftIcon,
  ArrowSquareOutIcon,
  ArrowUpIcon,
  AtIcon,
  DotsThreeIcon,
  FunnelSimpleIcon,
  PlusIcon,
} from '@phosphor-icons/react'
import type { Icon } from '@phosphor-icons/react'
import { getInitials } from '@tc96/core/helpers/initials'
import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import {
  recordSingleCrm1Labels,
  recordSingleCrm2Labels,
  recordSingleCrm3Labels,
  recordSingleCrm4Labels,
} from '@tc96/locales/pt-BR/blocks/records/record-single-crm'
import {
  crmWidget8Labels,
  crmWidget9Labels,
} from '@tc96/locales/pt-BR/blocks/widgets/crm-widget'
import {
  type ActivityCommentEntry,
  ActivityComposer,
  type ActivityEntry,
  ActivityFeed,
  ActivityItem,
  type ActivityValue,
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
  RecordGroupActionMenu,
  RecordGroupView,
  RecordProperties,
  RecordPropertyValue,
  RichTextEditor,
  SingleShell,
  SingleShellSections,
  StatList,
  StatusBadge,
  useComposerContext,
  Widget,
} from '@tc96/patterns'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { useVocabulary } from '@tc96/primitives/lib/locale'
import { activityIcons, propertyIcons } from '@tc96/primitives/lib/vocabulary'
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
  documentsSchema,
  nextStepsItems,
  nextStepsSchema,
  opportunitiesSchema,
  recordActions,
  recordOptions,
  recordSchema,
} from './fixtures/crm-page.ts'
import {
  leadActivityEntries,
  leadAssociationsItems,
  leadAssociationsSchema,
  leadAttentionItems,
  leadAttentionSchema,
  leadDocumentsItems,
  leadFirstContactSchema,
  leadFirstContactValue,
  leadIcons,
  leadNotes,
  leadOptions,
  leadOriginOptions,
  leadOriginSchema,
  leadOriginValue,
  leadProperties,
  leadRecordValue,
  leadSchema,
  leadTitle,
} from './fixtures/record-single-crm-1.ts'
import {
  companyActivityEntries,
  companyAddressSchema,
  companyAddressValue,
  companyDocumentsItems,
  companyIcons,
  companyNotes,
  companyOpportunitiesItems,
  companyImageUrl,
  companyOptions,
  companyPeopleItems,
  companyPeopleSchema,
  companyProperties,
  companyRecordValue,
  companySchema,
  companySubtitle,
  companySummary,
  companyTitle,
} from './fixtures/record-single-crm-2.ts'
import {
  personActivityEntries,
  personCompanies,
  personDocumentsItems,
  personIcons,
  personImageUrl,
  personNotes,
  personOpportunitiesItems,
  personProperties,
  personRecordValue,
  personSchema,
  personSubtitle,
  personSummary,
  personTitle,
} from './fixtures/record-single-crm-3.ts'
import {
  lostOpportunitySchema,
  nextStepWarning,
  opportunityActivityEntries,
  opportunityAttentionItems,
  opportunityAttentionSchema,
  opportunityCompanyItems,
  opportunityCompanySchema,
  opportunityContactItems,
  opportunityContactSchema,
  opportunityDocumentsItems,
  opportunityIcons,
  opportunityMoreActions,
  opportunityNotes,
  opportunityOptions,
  opportunityProperties,
  opportunityRecordValue,
  opportunitySchema,
  opportunityStages,
  opportunitySubtitle,
  opportunityTitle,
} from './fixtures/record-single-crm-4.ts'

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

function LeadTitle() {
  const [title, setTitle] = useState(leadTitle)
  return (
    <Text
      family="heading"
      onKeyDown={blurOnEnter}
      render={
        <h1>
          <EditableText
            ariaLabel={recordSingleCrm1Labels.title}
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

function LeadProperties() {
  const [value, setValue] = useState(leadProperties)
  return (
    <RecordProperties
      ariaLabel={recordSingleLabels.properties}
      icons={leadIcons}
      onValueChange={setValue}
      options={leadOptions}
      schema={leadSchema}
      timeZone="America/Sao_Paulo"
      value={value}
    />
  )
}

function LeadOrigin() {
  const [value, setValue] = useState(leadOriginValue)
  return (
    <RecordGroupView
      icons={leadIcons}
      options={leadOriginOptions}
      onValueChange={setValue}
      schema={leadOriginSchema}
      value={value}
      variant="card"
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

function CompanyAddress() {
  const [value, setValue] = useState(companyAddressValue)
  return (
    <RecordGroupView
      onValueChange={setValue}
      schema={companyAddressSchema}
      value={value}
      variant="card"
    />
  )
}

function PersonProperties() {
  const [value, setValue] = useState(personProperties)
  const [companies, setCompanies] =
    useState<readonly { href?: string; label: string; value: string }[]>(
      personCompanies,
    )
  const company = companies.find((item) => item.value === value.company)
  return (
    <RecordProperties
      ariaLabel={recordSingleCrm3Labels.properties}
      icons={personIcons}
      onValueChange={setValue}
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
              labels={{ select: { create: recordSingleCrm3Labels.newCompany } }}
              onCreate={(name) => {
                const created = `company-${companies.length + 1}`
                setCompanies([...companies, { label: name, value: created }])
                onValueChange(created)
              }}
              onValueChange={onValueChange}
              options={companies}
              property={property}
              value={chosen}
              variant="plain"
            />
            {company?.href ? (
              <a
                aria-label={recordSingleCrm3Labels.openWebsite(company.label)}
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

interface RecordHeadingProps {
  avatar?: ReactNode
  subtitle: string
  title: string
}

function RecordHeading({
  avatar,
  subtitle,
  title,
}: Readonly<RecordHeadingProps>) {
  return (
    <>
      {avatar}
      <Stack className="min-w-0 flex-1" gap="1">
        <Text
          family="heading"
          render={<h1 />}
          size="2xl"
          tracking="tight"
          weight="semibold"
        >
          {title}
        </Text>
        <Text foreground="muted" render={<p />} size="sm">
          {subtitle}
        </Text>
      </Stack>
    </>
  )
}

interface NextStepsProps {
  icons: Readonly<Record<string, Icon>>
  onItemOpen: () => void
}

function NextSteps({ icons, onItemOpen }: Readonly<NextStepsProps>) {
  const [items, setItems] = useState(nextStepsItems)
  return (
    <RecordGroupView
      chevron="start"
      count={
        items.length === nextStepsItems.length &&
        recordSingleLabels.attentionCount(1)
      }
      icons={icons}
      onItemAction={(id, action) => {
        if (action === 'task-complete')
          setItems(items.filter((item) => item.id !== id))
      }}
      onItemOpen={onItemOpen}
      schema={nextStepsSchema}
      value={items}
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
  email: string
  onAction: () => void
  periods: readonly Period[]
  phone: string
  stats: readonly { id: string; label: string; value: string }[]
  title: string
  whatsappUrl: string
}

function Relationship({
  email,
  onAction,
  periods,
  phone,
  stats,
  title,
  whatsappUrl,
}: Readonly<RelationshipProps>) {
  const { property } = useVocabulary()
  const [filter, setFilter] = useState<readonly string[]>([])
  const shown = interactionKinds.filter(
    ({ id }) => filter.length === 0 || filter.includes(id),
  )
  return (
    <Widget
      action={<InteractionFilter onValueChange={setFilter} value={filter} />}
      density="compact"
      labels={crmWidget8Labels}
      title={title}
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
        stats={stats}
        variant="muted"
      />
      <Stack direction="row">
        <Button className="min-w-0 flex-1" onClick={onAction}>
          <PlusIcon />
          Nova oportunidade
        </Button>
        <Button
          aria-label={crmWidget8Labels.phone}
          render={<a href={`tel:${phone}`} />}
          size="icon"
          title={crmWidget8Labels.phone}
          variant="secondary"
        >
          <PhoneIcon aria-hidden="true" />
        </Button>
        <Button
          aria-label={crmWidget8Labels.whatsapp}
          render={<a href={whatsappUrl} rel="noreferrer" target="_blank" />}
          size="icon"
          title={crmWidget8Labels.whatsapp}
          variant="secondary"
        >
          <WhatsappIcon aria-hidden="true" />
        </Button>
        <Button
          aria-label={property.email}
          render={<a href={`mailto:${email}`} />}
          size="icon"
          title={property.email}
          variant="secondary"
        >
          <EmailIcon aria-hidden="true" />
        </Button>
      </Stack>
    </Widget>
  )
}

const PhoneIcon = propertyIcons.phone
const EmailIcon = propertyIcons.email
const WhatsappIcon = activityIcons.whatsapp

type Outcome = 'lost' | 'won'

const reachedColors = {
  lost: 'bg-destructive',
  open: 'bg-primary',
  won: 'bg-success',
}

interface StageProgressProps {
  onAdvance: (stage: string) => void
  onWin: () => void
  outcome?: Outcome
  stage: string
}

function StageProgress({
  onAdvance,
  onWin,
  outcome,
  stage,
}: Readonly<StageProgressProps>) {
  const current = opportunityStages.findIndex(({ value }) => value === stage)
  const next = opportunityStages[current + 1]
  const reached = outcome === 'won' ? opportunityStages.length - 1 : current
  return (
    <Widget
      action={
        outcome ? (
          <StatusBadge status={outcome === 'won' ? 'success' : 'error'}>
            {crmWidget9Labels[outcome]}
          </StatusBadge>
        ) : null
      }
      density="compact"
      labels={crmWidget9Labels}
      title="Andamento"
    >
      <Stack gap="3">
        <Stack gap="1">
          <Text
            leading="tight"
            render={<p />}
            size="2xl"
            tracking="tight"
            weight="medium"
          >
            {opportunityStages[current]?.label}
          </Text>
          <Text foreground="muted" render={<p />} size="sm">
            {crmWidget9Labels.position(current + 1, opportunityStages.length)}
          </Text>
        </Stack>
        <Stack
          direction="row"
          gap="1"
          render={<ol aria-label={crmWidget9Labels.stages} />}
        >
          {opportunityStages.map(({ label, value }, index) => (
            <li
              aria-current={index === current ? 'step' : undefined}
              className={`h-1.5 flex-1 rounded-full ${index > reached ? 'bg-input' : reachedColors[outcome ?? 'open']}`}
              key={value}
            >
              <span className="sr-only">{label}</span>
            </li>
          ))}
        </Stack>
      </Stack>
      <StatList
        align="center"
        stats={[
          {
            id: 'inStage',
            label: 'Na etapa',
            value: stage === 'proposal' ? '5 dias' : '0 dias',
          },
          ...(outcome
            ? []
            : [{ id: 'close', label: 'Para fechar', value: '12 dias' }]),
        ]}
        variant="muted"
      />
      {!outcome && next ? (
        <Button onClick={() => onAdvance(next.value)}>
          {crmWidget9Labels.advance(next.label)}
        </Button>
      ) : null}
      {!outcome && !next ? (
        <Button onClick={onWin}>{crmWidget9Labels.win}</Button>
      ) : null}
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
  hasMore?: boolean
}

function RecordActivity({
  entries: initialEntries,
  hasMore = false,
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
        hasMore ? (
          <Button size="sm" variant="secondary">
            {recordSingleLabels.loadMore}
          </Button>
        ) : undefined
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

/** For one lead: the case it brings, where it came from and how fast it was answered. */
export const RecordSingleCrm1 = meta.story({
  args: {
    'aria-label': leadTitle,
    children: (
      <>
        <LeadProperties />
        <Separator />
        <RichTextEditor
          aria-label={recordSingleCrm1Labels.notes}
          defaultValue={leadNotes}
          onValueChange={fn()}
          placeholder={recordSingleCrm1Labels.notesPlaceholder}
        />
        <SingleShellSections>
          <RecordGroupView
            chevron="start"
            count={recordSingleCrm1Labels.attentionCount(1)}
            icons={leadIcons}
            onItemAction={fn()}
            onItemOpen={fn()}
            schema={leadAttentionSchema}
            value={leadAttentionItems}
          />
          <RecordActivity entries={leadActivityEntries} hasMore />
        </SingleShellSections>
      </>
    ),
    header: <LeadTitle />,
    sidebar: (
      <>
        <RecordGroupView
          defaultOpen={false}
          icons={leadIcons}
          onAdd={fn()}
          onItemOpen={fn()}
          schema={documentsSchema}
          value={leadDocumentsItems}
          variant="card"
        />
        <RecordGroupView
          icons={leadIcons}
          onAdd={fn()}
          onItemOpen={fn()}
          schema={leadAssociationsSchema}
          value={leadAssociationsItems}
          variant="card"
        />
        <LeadOrigin />
        <RecordGroupView
          icons={leadIcons}
          schema={leadFirstContactSchema}
          timeZone="America/Sao_Paulo"
          value={leadFirstContactValue}
          variant="card"
        />
        <RecordGroupView
          defaultOpen={false}
          schema={recordSchema}
          timeZone="America/Sao_Paulo"
          value={leadRecordValue}
          variant="card"
        />
      </>
    ),
  },
  name: 'RecordSingleCrm1',
})

/** For one company as an account: its people, its opportunities and the next steps with it. */
export const RecordSingleCrm2 = meta.story({
  args: {
    'aria-label': companyTitle,
    children: (
      <>
        <CompanyProperties />
        <Separator />
        <RichTextEditor
          aria-label={recordSingleCrm2Labels.notes}
          defaultValue={companyNotes}
          onValueChange={fn()}
          placeholder={recordSingleCrm2Labels.notesPlaceholder}
        />
        <SingleShellSections>
          <NextSteps icons={companyIcons} onItemOpen={fn()} />
          <div className="@4xl/page-frame:hidden">
            <Relationship
              onAction={fn()}
              title="Situação da conta"
              {...companySummary}
            />
          </div>
          <RecordActivity entries={companyActivityEntries} />
        </SingleShellSections>
      </>
    ),
    header: (
      <Stack align="start" direction="row" gap="3">
        <RecordHeading
          avatar={
            <Avatar aria-hidden="true" size="xl">
              <AvatarImage alt="" src={companyImageUrl} />
              <AvatarFallback>{getInitials(companyTitle)}</AvatarFallback>
            </Avatar>
          }
          subtitle={companySubtitle}
          title={companyTitle}
        />
        <RecordGroupActionMenu
          icon={DotsThreeIcon}
          items={recordActions}
          label={recordSingleCrm2Labels.moreActions}
          onSelect={fn()}
        />
      </Stack>
    ),
    sidebar: (
      <>
        <div className="hidden @4xl/page-frame:block">
          <Relationship
            onAction={fn()}
            title="Situação da conta"
            {...companySummary}
          />
        </div>
        <RecordGroupView
          icons={companyIcons}
          onAdd={fn()}
          schema={companyPeopleSchema}
          value={companyPeopleItems}
          variant="card"
        />
        <RecordGroupView
          icons={companyIcons}
          onAdd={fn()}
          schema={opportunitiesSchema}
          value={companyOpportunitiesItems}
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
          options={recordOptions}
          schema={recordSchema}
          timeZone="America/Sao_Paulo"
          value={companyRecordValue}
          variant="card"
        />
      </>
    ),
  },
  name: 'RecordSingleCrm2',
})

/** For one person of a sale: how to reach them, where they work and what is open with them. */
export const RecordSingleCrm3 = meta.story({
  args: {
    'aria-label': personTitle,
    children: (
      <>
        <PersonProperties />
        <Separator />
        <RichTextEditor
          aria-label={recordSingleCrm3Labels.notes}
          defaultValue={personNotes}
          onValueChange={fn()}
          placeholder={recordSingleCrm3Labels.notesPlaceholder}
        />
        <SingleShellSections>
          <NextSteps icons={personIcons} onItemOpen={fn()} />
          <div className="@4xl/page-frame:hidden">
            <Relationship
              onAction={fn()}
              title="Relacionamento"
              {...personSummary}
            />
          </div>
          <RecordActivity entries={personActivityEntries} />
        </SingleShellSections>
      </>
    ),
    header: (
      <Stack align="start" direction="row" gap="3">
        <RecordHeading
          avatar={
            <Avatar aria-hidden="true" size="xl">
              <AvatarImage alt="" src={personImageUrl} />
              <AvatarFallback>{getInitials(personTitle)}</AvatarFallback>
            </Avatar>
          }
          subtitle={personSubtitle}
          title={personTitle}
        />
        <RecordGroupActionMenu
          icon={DotsThreeIcon}
          items={recordActions}
          label={recordSingleCrm3Labels.moreActions}
          onSelect={fn()}
        />
      </Stack>
    ),
    sidebar: (
      <>
        <div className="hidden @4xl/page-frame:block">
          <Relationship
            onAction={fn()}
            title="Relacionamento"
            {...personSummary}
          />
        </div>
        <RecordGroupView
          icons={personIcons}
          onAdd={fn()}
          schema={opportunitiesSchema}
          value={personOpportunitiesItems}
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
          options={recordOptions}
          schema={recordSchema}
          timeZone="America/Sao_Paulo"
          value={personRecordValue}
          variant="card"
        />
      </>
    ),
  },
  name: 'RecordSingleCrm3',
})

/** For one opportunity: where it is in the pipeline, the next step and who decides. */
export const RecordSingleCrm4 = meta.story({
  args: {
    'aria-label': opportunityTitle,
    children: (
      <RichTextEditor
        aria-label={recordSingleCrm4Labels.notes}
        defaultValue={opportunityNotes}
        onValueChange={fn()}
        placeholder={recordSingleCrm4Labels.notesPlaceholder}
      />
    ),
    header: (
      <RecordHeading subtitle={opportunitySubtitle} title={opportunityTitle} />
    ),
    sidebar: (
      <>
        <RecordGroupView
          count={false}
          icons={opportunityIcons}
          onAdd={fn()}
          schema={opportunityContactSchema}
          value={opportunityContactItems}
          variant="card"
        />
        <RecordGroupView
          count={false}
          icons={opportunityIcons}
          onAdd={fn()}
          schema={opportunityCompanySchema}
          value={opportunityCompanyItems}
          variant="card"
        />
        <RecordGroupView
          defaultOpen={false}
          icons={opportunityIcons}
          onAdd={fn()}
          onItemOpen={fn()}
          schema={documentsSchema}
          value={opportunityDocumentsItems}
          variant="card"
        />
        <RecordGroupView
          defaultOpen={false}
          options={recordOptions}
          schema={recordSchema}
          timeZone="America/Sao_Paulo"
          value={opportunityRecordValue}
          variant="card"
        />
      </>
    ),
  },
  name: 'RecordSingleCrm4',
  render: function Render({ children, header, sidebar, ...args }) {
    const [value, setValue] = useState(opportunityProperties)
    const [outcome, setOutcome] = useState<Outcome>()
    const [planned, setPlanned] = useState(true)
    const progress = (
      <StageProgress
        onAdvance={(stage) => setValue({ ...value, stage })}
        onWin={() => setOutcome('won')}
        outcome={outcome}
        stage={value.stage ?? ''}
      />
    )
    return (
      <SingleShell
        {...args}
        header={
          <Stack align="start" direction="row" gap="3">
            {header}
            <RecordGroupActionMenu
              icon={DotsThreeIcon}
              items={opportunityMoreActions.filter(
                ({ id }) => id !== 'lose' || !outcome,
              )}
              label={recordSingleCrm4Labels.moreActions}
              onSelect={(id) => {
                if (id === 'lose') setOutcome('lost')
              }}
            />
          </Stack>
        }
        sidebar={
          <>
            <div className="hidden @4xl/page-frame:block">{progress}</div>
            {sidebar}
          </>
        }
      >
        <RecordProperties
          ariaLabel={recordSingleCrm4Labels.properties}
          icons={opportunityIcons}
          onValueChange={(next) => setValue({ ...value, ...next })}
          options={opportunityOptions}
          schema={
            outcome === 'lost' ? lostOpportunitySchema : opportunitySchema
          }
          timeZone="America/Sao_Paulo"
          value={value}
        />
        <Separator />
        {children}
        <SingleShellSections>
          {outcome ? null : (
            <RecordGroupView
              chevron="start"
              count={recordSingleCrm4Labels.attentionCount(1)}
              icons={opportunityIcons}
              onItemAction={(_id, action) => {
                if (action === 'complete') setPlanned(false)
              }}
              onItemOpen={() => setPlanned(true)}
              schema={opportunityAttentionSchema}
              value={planned ? opportunityAttentionItems : nextStepWarning}
            />
          )}
          <div className="@4xl/page-frame:hidden">{progress}</div>
          <RecordActivity entries={opportunityActivityEntries} />
        </SingleShellSections>
      </SingleShell>
    )
  },
})
