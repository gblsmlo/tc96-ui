import {
  ArrowUpIcon,
  CaretUpDownIcon,
  ChatCircleIcon,
  CheckIcon,
  DotsThreeIcon,
  EnvelopeOpenIcon,
  EnvelopeSimpleIcon,
  PlusIcon,
  XIcon,
} from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import {
  chatInit1Labels,
  chatInit2Labels,
  chatInit3Labels,
  chatInit4Labels,
  chatInit5Labels,
  chatInit6Labels,
} from '@tc96/locales/pt-BR/blocks/ai-agents/chat-init'
import {
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerSubmit,
  type ComposerValue,
  List,
  RecordGroup,
  RecordGroupActionMenu,
  RecordGroupFilter,
  type RecordGroupFilterValues,
  RecordGroupItem,
  StatusBadge,
} from '@tc96/patterns'
import { Alert, AlertAction, AlertTitle } from '@tc96/primitives/alert'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import {
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { Popover, PopoverPopup, PopoverTrigger } from '@tc96/primitives/popover'
import { renderAnchor } from '@tc96/primitives/render-anchor'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import {
  type ReactElement,
  type ReactNode,
  type RefObject,
  useRef,
  useState,
} from 'react'
import { flushSync } from 'react-dom'
import preview from '../../../../.storybook/preview'
import {
  attachActions,
  type ChatAction,
  type ChatChip,
  chatConnectors,
  chatModels,
  platformActions,
} from '../fixtures/chat-composer.tsx'
import {
  conversationActions,
  greeting,
  homeGreeting,
  recentConversations,
} from './fixtures/chat-history.ts'
import {
  type Activity,
  type ActivityType,
  activities,
  activityActions,
  activityStatuses,
  activityTypes,
} from './fixtures/chat-init-5.tsx'
import {
  deadlines,
  legalActions,
  legalActivities,
  legalActivityTypes,
  legalGreeting,
} from './fixtures/chat-init-6.tsx'

const DueIcon = propertyIcons.due

/** The first screen of a chat: the composer that starts a conversation and what the person can go back to. */
const meta = preview.meta({
  component: Composer,
  decorators: [
    (Story) => (
      <div className="flex h-svh flex-col">
        <Story />
      </div>
    ),
  ],
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  title: 'Blocks/AI & Agents/Chat Init',
})

type StartComposerProps = Readonly<{
  chips: readonly ChatChip[]
  connectable?: boolean
  draft: ComposerValue
  inputRef: RefObject<HTMLDivElement | null>
  labels: Omit<typeof chatInit2Labels, 'title'>
  onChipsChange: (chips: readonly ChatChip[]) => void
  onDraftChange: (draft: ComposerValue) => void
}>

function StartComposer({
  chips,
  connectable = true,
  draft,
  inputRef,
  labels,
  onChipsChange,
  onDraftChange,
}: StartComposerProps) {
  const [connectors, setConnectors] = useState(chatConnectors)
  const [model, setModel] = useState('atlas-pro')
  return (
    <Composer
      onSubmit={() => onDraftChange([])}
      onValueChange={onDraftChange}
      submitOnEnter="desktop"
      value={draft}
    >
      {chips.length > 0 ? (
        <Stack
          aria-label={labels.chips}
          className="px-2 pt-2"
          direction="row"
          gap="1"
          render={<ul />}
          wrap
        >
          {chips.map((chip) => (
            <li className="flex max-w-full" key={chip.id}>
              <Badge
                aria-label={labels.removeChip(chip.label)}
                className="max-w-full"
                onClick={() => {
                  onChipsChange(chips.filter(({ id }) => id !== chip.id))
                  inputRef.current?.focus()
                }}
                render={<button type="button" />}
                size="large"
                variant="secondary"
              >
                {chip.icon}
                <Text foreground="inherit" size="sm" truncate>
                  {chip.label}
                </Text>
                <XIcon aria-hidden="true" />
              </Badge>
            </li>
          ))}
        </Stack>
      ) : null}
      <ComposerInput
        aria-label={labels.prompt}
        placeholder={labels.promptPlaceholder}
        ref={inputRef}
        render={<textarea />}
      />
      <ComposerActions>
        <ComposerActionGroup>
          <Menu>
            <MenuTrigger
              render={
                <Button
                  aria-label={labels.attach}
                  size="icon-sm"
                  variant="ghost"
                />
              }
            >
              <PlusIcon aria-hidden="true" />
            </MenuTrigger>
            <MenuPopup
              align="start"
              className={connectable ? 'min-w-56' : undefined}
              side="bottom"
            >
              {attachActions.map(({ chip, icon, id, label }) => (
                <MenuItem
                  key={id}
                  onClick={() =>
                    onChipsChange(
                      chips.includes(chip) ? chips : [...chips, chip],
                    )
                  }
                >
                  {icon}
                  {label}
                </MenuItem>
              ))}
              {connectable ? (
                <>
                  <MenuSeparator />
                  <MenuGroup>
                    <MenuGroupLabel>{labels.connectors}</MenuGroupLabel>
                    {connectors.map((connector) => (
                      <MenuCheckboxItem
                        checked={connector.enabled}
                        key={connector.id}
                        onCheckedChange={(enabled) =>
                          setConnectors(
                            connectors.map((item) =>
                              item.id === connector.id
                                ? { ...item, enabled }
                                : item,
                            ),
                          )
                        }
                        variant="switch"
                      >
                        {connector.icon}
                        {connector.label}
                      </MenuCheckboxItem>
                    ))}
                  </MenuGroup>
                </>
              ) : null}
            </MenuPopup>
          </Menu>
        </ComposerActionGroup>
        <ComposerActionGroup align="end">
          <Menu>
            <MenuTrigger render={<Button size="sm" variant="ghost" />}>
              <span className="sr-only">{labels.model}</span>
              {chatModels.find(({ id }) => id === model)?.label}
              <CaretUpDownIcon aria-hidden="true" />
            </MenuTrigger>
            <MenuPopup align="end" className="min-w-56" side="bottom">
              <MenuRadioGroup
                aria-label={labels.model}
                onValueChange={setModel}
                value={model}
              >
                {chatModels.map(({ description, id, label }) => (
                  <MenuRadioItem closeOnClick key={id} value={id}>
                    <Stack gap="0" render={<span />}>
                      {label}
                      <Text foreground="muted" size="xs">
                        {description}
                      </Text>
                    </Stack>
                  </MenuRadioItem>
                ))}
              </MenuRadioGroup>
            </MenuPopup>
          </Menu>
          <ComposerSubmit
            render={
              <Button aria-label={labels.send} size="icon-sm">
                <ArrowUpIcon aria-hidden="true" />
              </Button>
            }
          />
        </ComposerActionGroup>
      </ComposerActions>
    </Composer>
  )
}

type StartProps = Omit<
  StartComposerProps,
  'connectable' | 'draft' | 'labels' | 'onDraftChange'
> &
  Readonly<{
    actions: readonly ChatAction[]
    labels: typeof chatInit3Labels
    title: string
  }>

function StartWithActions({
  actions,
  inputRef,
  labels,
  title,
  ...composer
}: StartProps) {
  const [draft, setDraft] = useState<ComposerValue>([])
  const writePrompt = (prompt: string) => {
    flushSync(() => setDraft([{ text: prompt, type: 'text' }]))
    const input = inputRef.current
    input?.focus()
    if (input instanceof HTMLTextAreaElement)
      input.setSelectionRange(input.value.length, input.value.length)
  }
  return (
    <Stack gap="6">
      <Text
        className="text-balance"
        family="heading"
        id="chat-start-title"
        render={<h1 />}
        size="2xl"
        tracking="tight"
        weight="semibold"
      >
        {title}
      </Text>
      <Stack gap="4">
        <StartComposer
          {...composer}
          draft={draft}
          inputRef={inputRef}
          labels={labels}
          onDraftChange={setDraft}
        />
        <Stack aria-label={labels.actions} direction="row" render={<ul />} wrap>
          {actions.map(({ icon, id, label, prompt }) => (
            <li key={id}>
              <Button
                onClick={() => writePrompt(prompt)}
                size="sm"
                variant="ghost"
              >
                {icon}
                {label}
              </Button>
            </li>
          ))}
        </Stack>
      </Stack>
    </Stack>
  )
}

function RecentList({
  actions,
  emptyLabel,
  labels,
  rows,
  title,
}: Readonly<{
  actions?: ReactNode
  emptyLabel?: string
  labels: Pick<typeof chatInit4Labels, 'showLess' | 'showMore'>
  rows: readonly ReactElement[]
  title: string
}>) {
  const [expanded, setExpanded] = useState(false)
  return (
    <RecordGroup
      actions={actions}
      collapsible={false}
      empty={rows.length === 0}
      emptyLabel={emptyLabel}
      footer={
        rows.length > 5 ? (
          <Button
            onClick={() => setExpanded(!expanded)}
            size="sm"
            variant="secondary"
          >
            {expanded ? labels.showLess : labels.showMore}
          </Button>
        ) : undefined
      }
      title={title}
    >
      {rows.length > 0 ? (
        <ScrollArea
          className="-mx-2 h-auto w-auto"
          contentProps={{ className: 'px-2' }}
          scrollFade
          viewportProps={{ 'aria-label': title, className: 'max-h-80' }}
        >
          <Stack gap="1" render={<ul />}>
            {expanded ? rows : rows.slice(0, 5)}
          </Stack>
        </ScrollArea>
      ) : null}
    </RecordGroup>
  )
}

function RecentConversations({
  labels,
  title,
}: Readonly<{
  labels: Pick<
    typeof chatInit4Labels,
    'conversationActions' | 'showLess' | 'showMore'
  >
  title: string
}>) {
  const [conversations, setConversations] = useState(recentConversations)
  return (
    <RecentList
      labels={labels}
      rows={conversations.map((conversation) => (
        <li key={conversation.id}>
          <RecordGroupItem
            href={conversation.href}
            leading={<ChatCircleIcon aria-hidden="true" />}
            meta={
              <time className="tabular-nums" dateTime={conversation.createdAt}>
                {formatDate(new Date(conversation.createdAt), 'day', {
                  locale: 'pt-BR',
                  timeZone: 'America/Sao_Paulo',
                })}
              </time>
            }
            title={conversation.title}
            trailing={
              <RecordGroupActionMenu
                icon={DotsThreeIcon}
                items={conversationActions}
                label={labels.conversationActions(conversation.title)}
                onSelect={(actionId) => {
                  if (actionId === 'delete')
                    setConversations(
                      conversations.filter(({ id }) => id !== conversation.id),
                    )
                }}
              />
            }
          />
        </li>
      ))}
      title={title}
    />
  )
}

function Activities({
  activities: firstActivities,
  labels,
  types,
}: Readonly<{
  activities: readonly Activity[]
  labels: typeof chatInit5Labels
  types: Readonly<Record<string, ActivityType>>
}>) {
  const [items, setItems] = useState(firstActivities)
  const [filterValues, setFilterValues] = useState<RecordGroupFilterValues>({})
  const accepts = (filterId: string, value = '') =>
    !filterValues[filterId]?.length || filterValues[filterId].includes(value)
  const shown = items.filter(
    ({ status, type, unread }) =>
      accepts('type', type.id) &&
      accepts('status', status?.id) &&
      accepts('read', unread ? 'unread' : 'read'),
  )
  return (
    <RecentList
      actions={
        <RecordGroupFilter
          clearLabel={labels.clearFilters}
          filters={[
            {
              allLabel: labels.allTypes,
              icon: propertyIcons.type,
              id: 'type',
              label: labels.type,
              options: Object.values(types).map(({ icon, id, label }) => ({
                icon,
                label,
                value: id,
              })),
            },
            {
              allLabel: labels.allStatuses,
              icon: propertyIcons.status,
              id: 'status',
              label: labels.status,
              options: Object.values(activityStatuses).map(({ id, label }) => ({
                label,
                value: id,
              })),
            },
            {
              allLabel: labels.allReadStates,
              icon: EnvelopeSimpleIcon,
              id: 'read',
              label: labels.readState,
              options: [
                { label: labels.unread, value: 'unread' },
                { label: labels.read, value: 'read' },
              ],
            },
          ]}
          filterValues={filterValues}
          label={labels.filter}
          onFilterValuesChange={setFilterValues}
        />
      }
      emptyLabel={labels.noMatches}
      labels={labels}
      rows={shown.map((activity) => (
        <li key={activity.id}>
          <RecordGroupItem
            href={activity.href}
            leading={
              <IconFrame color={activity.type.color} shape="rounded" size="sm">
                {activity.type.icon}
              </IconFrame>
            }
            meta={
              <>
                {activity.status ? (
                  <StatusBadge
                    className="sm:me-2"
                    status={activity.status.type}
                  >
                    {activity.status.label}
                  </StatusBadge>
                ) : null}
                <time className="max-sm:hidden" dateTime={activity.createdAt}>
                  {activity.when}
                </time>
              </>
            }
            title={
              activity.unread ? (
                <strong className="font-semibold">
                  {activity.title}
                  <span className="sr-only">, {labels.unread}</span>
                </strong>
              ) : (
                activity.title
              )
            }
            trailing={
              <RecordGroupActionMenu
                icon={DotsThreeIcon}
                items={[
                  {
                    icon: activity.unread
                      ? EnvelopeOpenIcon
                      : EnvelopeSimpleIcon,
                    id: 'read',
                    label: activity.unread
                      ? labels.markRead
                      : labels.markUnread,
                  },
                  ...activityActions,
                ]}
                label={labels.activityActions(activity.title)}
                onSelect={(actionId) =>
                  setItems(
                    actionId === 'archive'
                      ? items.filter(({ id }) => id !== activity.id)
                      : items.map((item) =>
                          item.id === activity.id
                            ? { ...item, unread: !item.unread }
                            : item,
                        ),
                  )
                }
              />
            }
          />
        </li>
      ))}
      title={labels.activities}
    />
  )
}

/** For the home of a chat, where a person starts a conversation or goes back to a recent one. */
export const ChatInit1 = meta.story({
  name: 'ChatInit1',
  render: function Render() {
    const inputRef = useRef<HTMLDivElement>(null)
    const [chips, setChips] = useState<readonly ChatChip[]>([])
    const [draft, setDraft] = useState<ComposerValue>([])
    return (
      <section
        aria-labelledby="chat-start-title"
        className="flex-1 px-4 pt-[max(--spacing(10),18svh)] pb-10"
      >
        <Stack className="mx-auto w-full max-w-2xl" gap="8">
          <Text
            align="center"
            className="text-balance"
            family="heading"
            id="chat-start-title"
            render={<h1 />}
            size="2xl"
            tracking="tight"
            weight="semibold"
          >
            {homeGreeting}
          </Text>
          <StartComposer
            chips={chips}
            connectable={false}
            draft={draft}
            inputRef={inputRef}
            labels={chatInit1Labels}
            onChipsChange={setChips}
            onDraftChange={setDraft}
          />
          <RecentConversations
            labels={chatInit1Labels}
            title={chatInit1Labels.recent}
          />
        </Stack>
      </section>
    )
  },
})

/** For a chat that opens with nothing but the question, with files and connectors behind the plus button. */
export const ChatInit2 = meta.story({
  name: 'ChatInit2',
  render: function Render() {
    const inputRef = useRef<HTMLDivElement>(null)
    const [chips, setChips] = useState<readonly ChatChip[]>([])
    const [draft, setDraft] = useState<ComposerValue>([])
    return (
      <section
        aria-labelledby="chat-start-title"
        className="flex-1 px-4 pt-[max(--spacing(10),28svh)] pb-10"
      >
        <Stack className="mx-auto w-full max-w-2xl" gap="6">
          <Text
            className="text-balance"
            family="heading"
            id="chat-start-title"
            render={<h1 />}
            size="2xl"
            tracking="tight"
            weight="semibold"
          >
            {greeting}
          </Text>
          <StartComposer
            chips={chips}
            draft={draft}
            inputRef={inputRef}
            labels={chatInit2Labels}
            onChipsChange={setChips}
            onDraftChange={setDraft}
          />
        </Stack>
      </section>
    )
  },
})

/** For a chat that also starts the work of the platform: an action writes its prompt in the composer and never sends it. */
export const ChatInit3 = meta.story({
  name: 'ChatInit3',
  render: function Render() {
    const inputRef = useRef<HTMLDivElement>(null)
    const [chips, setChips] = useState<readonly ChatChip[]>([])
    return (
      <section
        aria-labelledby="chat-start-title"
        className="flex-1 px-4 pt-[max(--spacing(10),28svh)] pb-10"
      >
        <div className="mx-auto w-full max-w-2xl">
          <StartWithActions
            actions={platformActions}
            chips={chips}
            inputRef={inputRef}
            labels={chatInit3Labels}
            onChipsChange={setChips}
            title={greeting}
          />
        </div>
      </section>
    )
  },
})

/** For a chat people come back to: the actions of the platform and then the history, one row per conversation. */
export const ChatInit4 = meta.story({
  name: 'ChatInit4',
  render: function Render() {
    const inputRef = useRef<HTMLDivElement>(null)
    const [chips, setChips] = useState<readonly ChatChip[]>([])
    return (
      <section
        aria-labelledby="chat-start-title"
        className="flex-1 px-4 pt-[max(--spacing(10),18svh)] pb-10"
      >
        <Stack className="mx-auto w-full max-w-2xl gap-10" gap="0">
          <StartWithActions
            actions={platformActions}
            chips={chips}
            inputRef={inputRef}
            labels={chatInit4Labels}
            onChipsChange={setChips}
            title={greeting}
          />
          <RecentConversations
            labels={chatInit4Labels}
            title={chatInit4Labels.history}
          />
        </Stack>
      </section>
    )
  },
})

/** For a chat that is also the inbox of the person: what reached them, by kind and status, under the composer. */
export const ChatInit5 = meta.story({
  name: 'ChatInit5',
  render: function Render() {
    const inputRef = useRef<HTMLDivElement>(null)
    const [chips, setChips] = useState<readonly ChatChip[]>([])
    return (
      <section
        aria-labelledby="chat-start-title"
        className="flex-1 px-4 pt-[max(--spacing(10),32svh)] pb-10"
      >
        <Stack className="mx-auto w-full max-w-2xl gap-10" gap="0">
          <StartWithActions
            actions={platformActions}
            chips={chips}
            inputRef={inputRef}
            labels={chatInit5Labels}
            onChipsChange={setChips}
            title={greeting}
          />
          <Activities
            activities={activities}
            labels={chatInit5Labels}
            types={activityTypes}
          />
        </Stack>
      </section>
    )
  },
})

/** For the chat of a law firm on a day with deadlines: an alert says how many expire today and adds them to the chat. */
export const ChatInit6 = meta.story({
  name: 'ChatInit6',
  render: function Render() {
    const alertRef = useRef<HTMLDivElement>(null)
    const inputRef = useRef<HTMLDivElement>(null)
    const [chips, setChips] = useState<readonly ChatChip[]>([])
    const missing = deadlines.filter(
      (deadline) => !chips.some(({ id }) => id === deadline.id),
    )
    return (
      <section
        aria-labelledby="chat-start-title"
        className="flex-1 px-4 pt-4 pb-10"
      >
        <Stack className="mx-auto w-full max-w-2xl gap-10" gap="0">
          <div className="min-h-[calc(32svh-3.5rem)]">
            <Alert ref={alertRef} role="status" variant="warning">
              <DueIcon
                aria-hidden="true"
                className="sm:row-span-2 sm:self-center"
              />
              <AlertTitle className="sm:row-span-2 sm:self-center">
                {chatInit6Labels.deadlinesTitle(deadlines.length)}
              </AlertTitle>
              <AlertAction className="max-sm:-ms-2.5">
                <Popover>
                  <PopoverTrigger render={<Button size="sm" variant="ghost" />}>
                    {chatInit6Labels.viewDeadlines}
                  </PopoverTrigger>
                  <PopoverPopup
                    align="end"
                    anchor={alertRef}
                    aria-label={chatInit6Labels.deadlinesTitle(
                      deadlines.length,
                    )}
                    className="w-[min(--spacing(96),calc(100vw-2rem))]"
                  >
                    <ul className="-m-3">
                      {deadlines.map((deadline) => (
                        <li key={deadline.id}>
                          <List
                            actions={
                              <Stack
                                align="end"
                                gap="0"
                                render={<time dateTime={deadline.dueAt} />}
                              >
                                <Text
                                  className="tabular-nums"
                                  size="sm"
                                  weight="medium"
                                >
                                  {formatDate(
                                    new Date(deadline.dueAt),
                                    'time',
                                    {
                                      locale: 'pt-BR',
                                      timeZone: 'America/Sao_Paulo',
                                    },
                                  )}
                                </Text>
                                <Text foreground="muted" size="sm">
                                  {deadline.remaining}
                                </Text>
                              </Stack>
                            }
                            description={deadline.subject}
                            render={renderAnchor(deadline.href)}
                            title={deadline.title}
                            variant="plain"
                          />
                        </li>
                      ))}
                    </ul>
                  </PopoverPopup>
                </Popover>
                <Button
                  disabled={missing.length === 0}
                  onClick={() => {
                    setChips([
                      ...missing.map(({ id, title }) => ({
                        icon: <DueIcon aria-hidden="true" />,
                        id,
                        label: title,
                      })),
                      ...chips,
                    ])
                    inputRef.current?.focus()
                  }}
                  size="sm"
                  variant="secondary"
                >
                  {missing.length === 0 ? (
                    <>
                      <CheckIcon aria-hidden="true" />
                      {chatInit6Labels.deadlinesAdded}
                    </>
                  ) : (
                    chatInit6Labels.addDeadlines
                  )}
                </Button>
              </AlertAction>
            </Alert>
          </div>
          <StartWithActions
            actions={legalActions}
            chips={chips}
            inputRef={inputRef}
            labels={chatInit6Labels}
            onChipsChange={setChips}
            title={legalGreeting}
          />
          <Activities
            activities={legalActivities}
            labels={chatInit6Labels}
            types={legalActivityTypes}
          />
        </Stack>
      </section>
    )
  },
})
