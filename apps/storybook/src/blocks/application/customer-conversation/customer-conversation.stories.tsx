import {
  ArrowBendUpLeftIcon,
  ArrowCounterClockwiseIcon,
  CaretUpDownIcon,
  ChatsIcon,
  CheckIcon,
  DotsThreeIcon,
  LockSimpleIcon,
  SidebarSimpleIcon,
} from '@phosphor-icons/react'
import {
  dayOffsetInTimeZone,
  formatDate,
  formatRelativeDay,
} from '@tc96/core/helpers/date'
import { getInitials } from '@tc96/core/helpers/initials'
import {
  customerConversation1Labels,
  customerConversation2Labels,
} from '@tc96/locales/pt-BR/blocks/application/customer-conversation'
import {
  ChatConversation,
  ChatDatePill,
  ChatDeliveryIndicator,
  ChatEmptyState,
  ChatMessage,
  ChatMessageText,
  ChatsPanelItem,
  ChatsPanelList,
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerSubmit,
  type ComposerValue,
  getComposerText,
  PageFrame,
  RecordGroupActionMenu,
  RecordGroupFilter,
  RecordPreviewContent,
  type RecordPreviewTabIdOf,
  RecordPreviewView,
  SidePanel,
  StatusBadge,
  useChatScroll,
} from '@tc96/patterns'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Badge } from '@tc96/primitives/badge'
import { Button, type ButtonProps } from '@tc96/primitives/button'
import { Container } from '@tc96/primitives/container'
import {
  Menu,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@tc96/primitives/menu'
import {
  SegmentedControl,
  SegmentedControlItem,
} from '@tc96/primitives/segmented-control'
import {
  Sheet,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@tc96/primitives/sheet'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { TogglePrimitive } from '@tc96/primitives/toggle'
import { ToggleGroupPrimitive } from '@tc96/primitives/toggle-group'
import {
  Tooltip,
  TooltipPopup,
  type TooltipPopupProps,
  TooltipTrigger,
} from '@tc96/primitives/tooltip'
import { type ReactElement, type ReactNode, useId, useState } from 'react'
import preview from '../../../../.storybook/preview'
import {
  detailsIcons,
  detailsSchema,
  inboxActions,
  inboxAgents,
  inboxChannels,
  type InboxContact,
  inboxDates,
  inboxFilters,
  type InboxMessage,
  type InboxMode,
  inboxNow,
  inboxSorts,
  inboxTags,
  inboxTeams,
  type InboxView,
  inboxViewer,
} from './fixtures/customer-conversation.ts'
import { type CustomerInbox, useCustomerInbox } from './use-customer-inbox.ts'
import { usePanelOpen } from './use-panel-open.ts'

/** The inbox of a team that answers customers on several channels: the conversations, the open one with replies and private notes, and the details of the contact. */
const meta = preview.meta({
  component: ChatConversation,
  decorators: [
    (Story) => (
      <div className="flex h-svh flex-col">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: { disable: true },
    docs: { source: { inlineLimit: 1800 } },
    layout: 'fullscreen',
  },
  title: 'Blocks/Application/Customer Conversation',
})

type Conversation = NonNullable<CustomerInbox['conversation']>

const views: readonly InboxView[] = ['mine', 'unassigned', 'all']

const modes: readonly InboxMode[] = ['reply', 'note']

const modeIcons = { note: LockSimpleIcon, reply: ArrowBendUpLeftIcon }

const dayOffset = (at: string) =>
  dayOffsetInTimeZone(inboxNow, new Date(at), inboxDates.timeZone)

const timeOf = (at: string) => formatDate(new Date(at), 'time', inboxDates)

function dayOf(at: string) {
  const offset = dayOffset(at)
  return offset === 0 || offset === -1
    ? formatRelativeDay(offset, inboxDates.locale)
    : formatDate(new Date(at), 'date', inboxDates)
}

function rowTimeOf(at: string) {
  const offset = dayOffset(at)
  if (offset === 0) return timeOf(at)
  if (offset === -1) return formatRelativeDay(offset, inboxDates.locale)
  return formatDate(new Date(at), 'dayNumeric', inboxDates)
}

function daysOf(messages: readonly InboxMessage[]) {
  const days: { label: string; messages: InboxMessage[] }[] = []
  for (const message of messages) {
    const label = dayOf(message.at)
    const last = days.at(-1)
    if (last?.label === label) last.messages.push(message)
    else days.push({ label, messages: [message] })
  }
  return days
}

const authorOf = (message: InboxMessage) =>
  'author' in message ? message.author : undefined

const continues = (message: InboxMessage, previous?: InboxMessage) =>
  previous !== undefined &&
  message.kind === previous.kind &&
  authorOf(message) === authorOf(previous)

function IconButton({
  children,
  label,
  tooltip = label,
  tooltipSide,
  ...props
}: Readonly<
  ButtonProps & {
    label: string
    tooltip?: string
    tooltipSide?: TooltipPopupProps['side']
  }
>) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button size="icon-sm" variant="ghost" {...props} aria-label={label}>
            {children}
          </Button>
        }
      />
      <TooltipPopup side={tooltipSide}>{tooltip}</TooltipPopup>
    </Tooltip>
  )
}

function ContactAvatar({
  contact,
  size,
}: Readonly<{ contact: InboxContact; size?: 'lg' }>) {
  return (
    <Avatar aria-hidden="true" size={size}>
      {contact.imageUrl ? <AvatarImage alt="" src={contact.imageUrl} /> : null}
      <AvatarFallback>{getInitials(contact.name)}</AvatarFallback>
    </Avatar>
  )
}

function LastMessage({
  message,
  tags: [tag, ...others],
}: Readonly<{ message: InboxMessage; tags: readonly string[] }>) {
  return (
    <Stack
      align="center"
      className="min-w-0 gap-1.5"
      direction="row"
      gap="0"
      render={<span />}
    >
      {message.kind === 'reply' ? (
        <>
          <ArrowBendUpLeftIcon aria-hidden="true" className="shrink-0" />
          <span className="sr-only">
            {customerConversation1Labels.sentByTeam}
          </span>
        </>
      ) : null}
      {message.kind === 'note' ? (
        <>
          <LockSimpleIcon aria-hidden="true" className="shrink-0" />
          <span className="sr-only">
            {customerConversation1Labels.modes.note}:
          </span>
        </>
      ) : null}
      <Text className="min-w-0" foreground="inherit" size="sm" truncate>
        {message.text}
      </Text>
      {tag ? (
        <Badge className="shrink-0" variant="outline">
          {tag}
        </Badge>
      ) : null}
      {others.length > 0 ? (
        <>
          <Badge aria-hidden="true" className="shrink-0" variant="outline">
            +{others.length}
          </Badge>
          <span className="sr-only">
            {customerConversation1Labels.moreTags(others)}
          </span>
        </>
      ) : null}
    </Stack>
  )
}

function ConversationList({
  inbox,
  onOpen,
}: Readonly<{ inbox: CustomerInbox; onOpen: (id: string) => void }>) {
  return (
    <>
      <Stack align="center" direction="row" wrap>
        <ToggleGroupPrimitive
          aria-label={customerConversation1Labels.view}
          className="flex-1"
          onValueChange={([next]) => {
            if (next) inbox.setView(next)
          }}
          render={<SegmentedControl size="sm" />}
          value={[inbox.view]}
        >
          {views.map((view) => (
            <TogglePrimitive
              key={view}
              render={<SegmentedControlItem className="flex-auto" />}
              value={view}
            >
              {customerConversation1Labels.views[view]}
              <Text className="tabular-nums" foreground="inherit" size="xs">
                {inbox.viewCounts[view]}
              </Text>
            </TogglePrimitive>
          ))}
        </ToggleGroupPrimitive>
        <RecordGroupFilter
          clearLabel={customerConversation1Labels.clearFilters}
          filterLabel={customerConversation1Labels.filterBy}
          filters={inboxFilters}
          filterValues={inbox.filterValues}
          label={customerConversation1Labels.filter}
          onFilterValuesChange={inbox.setFilterValues}
          onSortChange={inbox.setSort}
          sortLabel={customerConversation1Labels.sort}
          sortOptions={inboxSorts}
          sortValue={inbox.sort}
        />
      </Stack>
      <div className="-mx-2 pt-2">
        {inbox.conversations.length > 0 ? (
          <ChatsPanelList aria-label={customerConversation1Labels.title}>
            {inbox.conversations.map((conversation) => {
              const { contact, id, lastMessage, tags, unreadCount } =
                conversation
              const channel = inboxChannels[conversation.channel]
              return (
                <ChatsPanelItem
                  avatar={<ContactAvatar contact={contact} size="lg" />}
                  channel={channel?.mark}
                  channelLabel={channel?.label}
                  key={id}
                  name={
                    <>
                      {contact.name}{' '}
                      <Text foreground="inherit" size="xs">
                        {conversation.inbox}
                      </Text>
                    </>
                  }
                  onClick={() => onOpen(id)}
                  preview={<LastMessage message={lastMessage} tags={tags} />}
                  selected={id === inbox.conversation?.id}
                  time={
                    <time dateTime={lastMessage.at}>
                      {rowTimeOf(lastMessage.at)}
                    </time>
                  }
                  unreadCount={unreadCount}
                  unreadLabel={customerConversation1Labels.unread(unreadCount)}
                />
              )
            })}
          </ChatsPanelList>
        ) : (
          <ChatEmptyState
            description={customerConversation1Labels.listEmptyDescription}
            icon={<ChatsIcon aria-hidden="true" />}
            title={customerConversation1Labels.listEmptyTitle}
          />
        )}
      </div>
    </>
  )
}

function ConversationListSheet({
  children,
  inbox,
  trigger,
}: Readonly<{
  children?: ReactNode
  inbox: CustomerInbox
  trigger: ReactElement
}>) {
  const [open, setOpen] = useState(false)
  return (
    <Sheet onOpenChange={setOpen} open={open}>
      <SheetTrigger render={trigger}>{children}</SheetTrigger>
      <SheetPopup
        closeProps={{ 'aria-label': customerConversation1Labels.closeList }}
        side="left"
      >
        <SheetHeader>
          <SheetTitle>{customerConversation1Labels.title}</SheetTitle>
        </SheetHeader>
        <SheetPanel>
          <ConversationList
            inbox={inbox}
            onOpen={(id) => {
              setOpen(false)
              inbox.open(id)
            }}
          />
        </SheetPanel>
      </SheetPopup>
    </Sheet>
  )
}

function ConversationIdentity({
  conversation,
  titleId,
}: Readonly<{ conversation: Conversation; titleId: string }>) {
  const { closed, contact, inbox } = conversation
  const channel = inboxChannels[conversation.channel]
  return (
    <>
      <ContactAvatar contact={contact} size="lg" />
      <Stack className="min-w-0 flex-1" gap="0">
        <Stack
          align="center"
          className="gap-y-0 @lg/page-frame:flex-nowrap"
          direction="row"
          wrap
        >
          <Text
            id={titleId}
            render={<h2 />}
            size="base"
            truncate
            weight="semibold"
          >
            {contact.name}
          </Text>
          {closed ? (
            <StatusBadge status="success">
              {customerConversation1Labels.closed}
            </StatusBadge>
          ) : null}
        </Stack>
        <Stack align="center" direction="row" gap="1">
          {channel?.mark ? (
            <img
              alt={channel.label}
              className="size-3.5 shrink-0"
              src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(channel.mark.svg)}`}
            />
          ) : null}
          <Text foreground="muted" size="sm" truncate>
            {inbox}
          </Text>
        </Stack>
      </Stack>
    </>
  )
}

function ConversationCommands({
  conversation: { closed, owner },
  inbox,
}: Readonly<{ conversation: Conversation; inbox: CustomerInbox }>) {
  const ClosingIcon = closed ? ArrowCounterClockwiseIcon : CheckIcon
  const closingLabel = closed
    ? customerConversation1Labels.reopen
    : customerConversation1Labels.resolve
  const closing = {
    onClick: () => inbox.setClosed(!closed),
    variant: closed ? 'outline' : 'default',
  } as const
  return (
    <>
      <RecordGroupActionMenu
        icon={DotsThreeIcon}
        items={inboxActions.map((action) => ({
          ...action,
          disabled: action.id === 'assign' && owner === inboxViewer.value,
        }))}
        label={customerConversation1Labels.moreActions}
        onSelect={(action) => {
          if (action === 'assign') inbox.assignToMe()
          if (action === 'unread') inbox.markAsUnread()
        }}
      />
      <IconButton
        {...closing}
        className="@lg/page-frame:hidden"
        label={closingLabel}
      >
        <ClosingIcon aria-hidden="true" />
      </IconButton>
      <Button
        {...closing}
        className="hidden @lg/page-frame:inline-flex"
        size="sm"
      >
        <ClosingIcon aria-hidden="true" />
        {closingLabel}
      </Button>
    </>
  )
}

function TimelineEntry({
  contact,
  grouped,
  message,
}: Readonly<{
  contact: InboxContact
  grouped: boolean
  message: InboxMessage
}>) {
  const time = <time dateTime={message.at}>{timeOf(message.at)}</time>

  if (message.kind === 'event')
    return (
      <Text align="center" foreground="muted" render={<p />} size="xs">
        {message.text} · {time}
      </Text>
    )

  if (message.kind === 'customer')
    return (
      <ChatMessage
        author={contact.name}
        avatar={<ContactAvatar contact={contact} />}
        footer={time}
        grouped={grouped}
        side="incoming"
      >
        {message.text}
      </ChatMessage>
    )

  if (message.kind === 'note')
    return (
      <ChatMessage
        footer={
          <span>
            {message.author} · {time}
          </span>
        }
        grouped={grouped}
        side="outgoing"
      >
        <Stack align="center" direction="row" gap="1">
          <LockSimpleIcon aria-hidden="true" />
          <Text foreground="inherit" size="xs" weight="medium">
            {customerConversation1Labels.modes.note}
          </Text>
        </Stack>
        <ChatMessageText text={message.text} />
      </ChatMessage>
    )

  return (
    <ChatMessage
      footer={
        <>
          <span>
            {message.author} · {time}
          </span>
          <ChatDeliveryIndicator
            label={customerConversation1Labels.delivery[message.delivery]}
            status={message.delivery}
          />
        </>
      }
      grouped={grouped}
      side="outgoing"
    >
      {message.text}
    </ChatMessage>
  )
}

function ConversationComposer({
  onSend,
}: Readonly<{ onSend: (text: string, mode: InboxMode) => void }>) {
  const [mode, setMode] = useState<InboxMode>('reply')
  const [drafts, setDrafts] = useState<Record<InboxMode, ComposerValue>>({
    note: [],
    reply: [],
  })
  const setDraft = (draft: ComposerValue) =>
    setDrafts((current) => ({ ...current, [mode]: draft }))
  const ModeIcon = modeIcons[mode]
  return (
    <Composer
      onSubmit={(value) => {
        const text = getComposerText(value).trim()
        if (!text) return
        setDraft([])
        onSend(text, mode)
      }}
      onValueChange={setDraft}
      submitOnEnter="desktop"
      value={drafts[mode]}
    >
      <ComposerInput
        aria-label={customerConversation1Labels.modes[mode]}
        placeholder={
          mode === 'note'
            ? customerConversation1Labels.notePlaceholder
            : customerConversation1Labels.replyPlaceholder
        }
        render={<textarea />}
      />
      <ComposerActions>
        <ComposerActionGroup align="start">
          <Menu>
            <MenuTrigger render={<Button size="sm" variant="ghost" />}>
              <ModeIcon aria-hidden="true" />
              <span className="sr-only">
                {customerConversation1Labels.mode}
              </span>
              {customerConversation1Labels.modes[mode]}
              <CaretUpDownIcon aria-hidden="true" />
            </MenuTrigger>
            <MenuPopup align="start" side="top">
              <MenuRadioGroup
                aria-label={customerConversation1Labels.mode}
                onValueChange={setMode}
                value={mode}
              >
                {modes.map((id) => {
                  const Icon = modeIcons[id]
                  return (
                    <MenuRadioItem closeOnClick key={id} value={id}>
                      <Icon aria-hidden="true" />
                      {customerConversation1Labels.modes[id]}
                    </MenuRadioItem>
                  )
                })}
              </MenuRadioGroup>
            </MenuPopup>
          </Menu>
        </ComposerActionGroup>
        <ComposerActionGroup align="end">
          <ComposerSubmit
            render={
              <Button size="sm">
                {mode === 'note'
                  ? customerConversation1Labels.noteSend
                  : customerConversation1Labels.replySend}
              </Button>
            }
          />
        </ComposerActionGroup>
      </ComposerActions>
    </Composer>
  )
}

function ConversationThread({
  conversation: { contact, messages },
  onSend,
}: Readonly<{
  conversation: Conversation
  onSend: (text: string, mode: InboxMode) => void
}>) {
  const scroll = useChatScroll({ itemCount: messages.length })
  return (
    <>
      <ChatConversation
        jumpLabel={customerConversation1Labels.jump}
        label={customerConversation1Labels.thread(contact.name)}
        scroll={scroll}
      >
        <Container
          padded={false}
          render={<Stack className="pt-4" gap="6" />}
          size="md"
        >
          {daysOf(messages).map((day) => (
            <Stack gap="4" key={day.label}>
              <ChatDatePill>{day.label}</ChatDatePill>
              {day.messages.map((message, index) => (
                <TimelineEntry
                  contact={contact}
                  grouped={continues(message, day.messages[index - 1])}
                  key={message.id}
                  message={message}
                />
              ))}
            </Stack>
          ))}
        </Container>
      </ChatConversation>
      <div className="shrink-0 px-4 pt-2">
        <Container padded={false} size="md">
          <ConversationComposer
            onSend={(text, mode) => {
              scroll.atBottomRef.current = true
              onSend(text, mode)
            }}
          />
        </Container>
      </div>
    </>
  )
}

function NoConversation() {
  return (
    <div className="flex min-h-0 flex-1 flex-col justify-center">
      <ChatEmptyState
        description={customerConversation1Labels.selectDescription}
        icon={<ChatsIcon aria-hidden="true" />}
        title={customerConversation1Labels.selectTitle}
      />
    </div>
  )
}

function ConversationDock({
  inbox,
  panel,
}: Readonly<{
  inbox: CustomerInbox
  panel: ReturnType<typeof usePanelOpen>
}>) {
  return (
    <div
      className="relative hidden shrink-0 @4xl/page-frame:block"
      style={{ width: 106 }}
    >
      <SidePanel defaultSize={74} side="left" variant="floating">
        <Stack align="center">
          <div className="sticky top-0 z-10 -mx-1 -mt-4 bg-popover px-1 pt-4 pb-1">
            <IconButton
              aria-expanded={false}
              label={customerConversation2Labels.expandList}
              onClick={panel.toggle}
              ref={panel.controlRef}
              tooltipSide="right"
            >
              <SidebarSimpleIcon aria-hidden="true" />
            </IconButton>
          </div>
          {inbox.conversations.length > 0 ? (
            <Stack
              aria-label={customerConversation2Labels.title}
              render={<ul />}
            >
              {inbox.conversations.map((conversation) => {
                const { contact, id, unreadCount } = conversation
                const channel = inboxChannels[conversation.channel]
                const selected = id === inbox.conversation?.id
                return (
                  <li key={id}>
                    <IconButton
                      aria-current={selected ? 'true' : undefined}
                      className="scroll-mt-14"
                      label={[
                        contact.name,
                        channel?.label,
                        unreadCount > 0
                          ? customerConversation2Labels.unread(unreadCount)
                          : undefined,
                      ]
                        .filter(Boolean)
                        .join(', ')}
                      onClick={() => inbox.open(id)}
                      size="icon-xl"
                      tooltip={contact.name}
                      tooltipSide="right"
                      variant={selected ? 'outline' : 'ghost'}
                    >
                      <ContactAvatar contact={contact} />
                      {unreadCount > 0 ? (
                        <Badge className="absolute -end-1 -top-1 rounded-full">
                          {unreadCount}
                        </Badge>
                      ) : null}
                      {channel?.mark ? (
                        <img
                          alt=""
                          className="absolute end-0 bottom-0 size-3.5 rounded-full bg-popover"
                          src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(channel.mark.svg)}`}
                        />
                      ) : null}
                    </IconButton>
                  </li>
                )
              })}
            </Stack>
          ) : null}
        </Stack>
      </SidePanel>
    </div>
  )
}

/** For a team that answers customers on WhatsApp, Instagram, Messenger, email and the website in one page, with the list and the details always beside the conversation. */
export const CustomerConversation1 = meta.story({
  name: 'CustomerConversation1',
  render: function Render() {
    const inbox = useCustomerInbox('camila-entrega')
    const [previewOpen, setPreviewOpen] = useState(false)
    const [tab, setTab] =
      useState<RecordPreviewTabIdOf<typeof detailsSchema>>('contact')
    const titleId = useId()
    const { conversation } = inbox
    const details = {
      ...inboxDates,
      groups: {
        conversation: {
          options: { owner: inboxAgents, tags: inboxTags, team: inboxTeams },
        },
        history: { onItemOpen: inbox.open },
      },
      icons: detailsIcons,
      onTabChange: setTab,
      onValueChange: inbox.changeDetails,
      schema: detailsSchema,
      tab,
      value: inbox.details,
    }
    return (
      <PageFrame>
        <Stack className="min-h-0 flex-1" direction="row" gap="0">
          <SidePanel
            className="hidden @4xl/page-frame:flex"
            defaultSize={360}
            resize={{
              label: customerConversation1Labels.resizeList,
              maxSize: 460,
              minSize: 320,
            }}
            side="left"
            title={customerConversation1Labels.title}
          >
            <ConversationList inbox={inbox} onOpen={inbox.open} />
          </SidePanel>
          <Stack className="min-h-0 min-w-0 flex-1" gap="0">
            <div className="shrink-0 px-2 pt-2 @4xl/page-frame:hidden">
              <ConversationListSheet
                inbox={inbox}
                trigger={<Button size="sm" variant="ghost" />}
              >
                <ChatsIcon aria-hidden="true" />
                {customerConversation1Labels.title}
              </ConversationListSheet>
            </div>
            {conversation ? (
              <Stack
                aria-labelledby={titleId}
                className="min-h-0 flex-1 pb-4"
                gap="0"
                render={<section />}
              >
                <Stack
                  align="center"
                  className="shrink-0 border-b px-4 py-3"
                  direction="row"
                  gap="3"
                  render={<header />}
                >
                  <ConversationIdentity
                    conversation={conversation}
                    titleId={titleId}
                  />
                  <Stack
                    align="center"
                    className="shrink-0"
                    direction="row"
                    gap="1"
                  >
                    <Button
                      aria-label={customerConversation1Labels.details}
                      className="@6xl/page-frame:hidden"
                      onClick={() => setPreviewOpen(true)}
                      size="icon-sm"
                      variant="ghost"
                    >
                      <SidebarSimpleIcon aria-hidden="true" mirrored />
                    </Button>
                    <ConversationCommands
                      conversation={conversation}
                      inbox={inbox}
                    />
                  </Stack>
                </Stack>
                <ConversationThread
                  conversation={conversation}
                  key={conversation.id}
                  onSend={inbox.send}
                />
              </Stack>
            ) : (
              <NoConversation />
            )}
          </Stack>
          {conversation ? (
            <SidePanel
              className="hidden @6xl/page-frame:flex"
              defaultSize={340}
              resize={{
                label: customerConversation1Labels.resizeDetails,
                maxSize: 460,
                minSize: 300,
              }}
              title={customerConversation1Labels.details}
            >
              <RecordPreviewContent {...details} />
            </SidePanel>
          ) : null}
          <RecordPreviewView
            {...details}
            description={conversation?.inbox}
            onOpenChange={setPreviewOpen}
            open={previewOpen}
            title={conversation?.contact.name}
          />
        </Stack>
      </PageFrame>
    )
  },
})

/** For the same inbox when the conversation needs more room: the list collapses to a dock of avatars and the details to a rail with the icon of each tab. */
export const CustomerConversation2 = meta.story({
  name: 'CustomerConversation2',
  render: function Render() {
    const inbox = useCustomerInbox('camila-entrega')
    const detailsPanel = usePanelOpen()
    const listPanel = usePanelOpen()
    const [previewOpen, setPreviewOpen] = useState(false)
    const [tab, setTab] =
      useState<RecordPreviewTabIdOf<typeof detailsSchema>>('contact')
    const titleId = useId()
    const { conversation } = inbox
    const details = {
      ...inboxDates,
      groups: {
        conversation: {
          options: { owner: inboxAgents, tags: inboxTags, team: inboxTeams },
        },
        history: { onItemOpen: inbox.open },
      },
      icons: detailsIcons,
      onTabChange: setTab,
      onValueChange: inbox.changeDetails,
      schema: detailsSchema,
      tab,
      value: inbox.details,
    }
    return (
      <PageFrame>
        <Stack className="min-h-0 flex-1" direction="row" gap="0">
          <SidePanel
            className="hidden @4xl/page-frame:flex"
            defaultSize={360}
            open={listPanel.open}
            resize={{
              label: customerConversation2Labels.resizeList,
              maxSize: 460,
              minSize: 320,
            }}
            side="left"
            title={customerConversation2Labels.title}
          >
            <ConversationList inbox={inbox} onOpen={inbox.open} />
          </SidePanel>
          {listPanel.open ? null : (
            <ConversationDock inbox={inbox} panel={listPanel} />
          )}
          <Stack
            aria-labelledby={conversation ? titleId : undefined}
            className="min-h-0 min-w-0 flex-1 pb-4"
            gap="0"
            render={<section />}
          >
            <Stack
              align="center"
              className={
                conversation || listPanel.open
                  ? 'shrink-0 border-b px-4 py-3'
                  : 'shrink-0 border-b px-4 py-3 @4xl/page-frame:hidden'
              }
              direction="row"
              gap="3"
              render={<header />}
            >
              {listPanel.open ? (
                <IconButton
                  aria-expanded
                  className="hidden @4xl/page-frame:inline-flex"
                  label={customerConversation2Labels.collapseList}
                  onClick={listPanel.toggle}
                  ref={listPanel.controlRef}
                >
                  <SidebarSimpleIcon aria-hidden="true" />
                </IconButton>
              ) : null}
              <ConversationListSheet
                inbox={inbox}
                trigger={
                  <IconButton
                    className="@4xl/page-frame:hidden"
                    label={customerConversation2Labels.title}
                  >
                    <SidebarSimpleIcon aria-hidden="true" />
                  </IconButton>
                }
              />
              {conversation ? (
                <>
                  <ConversationIdentity
                    conversation={conversation}
                    titleId={titleId}
                  />
                  <Stack
                    align="center"
                    className="ms-auto shrink-0"
                    direction="row"
                    gap="1"
                  >
                    <ConversationCommands
                      conversation={conversation}
                      inbox={inbox}
                    />
                    {detailsPanel.open ? (
                      <IconButton
                        aria-expanded
                        className="hidden @6xl/page-frame:inline-flex"
                        label={customerConversation2Labels.collapseDetails}
                        onClick={detailsPanel.toggle}
                        ref={detailsPanel.controlRef}
                      >
                        <SidebarSimpleIcon aria-hidden="true" mirrored />
                      </IconButton>
                    ) : null}
                    <IconButton
                      aria-expanded={previewOpen}
                      aria-haspopup="dialog"
                      className="@6xl/page-frame:hidden"
                      label={customerConversation2Labels.details}
                      onClick={() => setPreviewOpen(true)}
                    >
                      <SidebarSimpleIcon aria-hidden="true" mirrored />
                    </IconButton>
                  </Stack>
                </>
              ) : null}
            </Stack>
            {conversation ? (
              <ConversationThread
                conversation={conversation}
                key={conversation.id}
                onSend={inbox.send}
              />
            ) : (
              <NoConversation />
            )}
          </Stack>
          {conversation ? (
            <SidePanel
              className="hidden @6xl/page-frame:flex"
              defaultSize={340}
              open={detailsPanel.open}
              resize={{
                label: customerConversation2Labels.resizeDetails,
                maxSize: 460,
                minSize: 300,
              }}
              title={customerConversation2Labels.details}
            >
              <RecordPreviewContent {...details} />
            </SidePanel>
          ) : null}
          {conversation && !detailsPanel.open ? (
            <SidePanel className="hidden @6xl/page-frame:flex" defaultSize={64}>
              <Stack align="center">
                <IconButton
                  aria-expanded={false}
                  label={customerConversation2Labels.expandDetails}
                  onClick={detailsPanel.toggle}
                  ref={detailsPanel.controlRef}
                  tooltipSide="left"
                >
                  <SidebarSimpleIcon aria-hidden="true" mirrored />
                </IconButton>
                <Stack
                  aria-label={customerConversation2Labels.details}
                  render={<ul />}
                >
                  {detailsSchema.tabs.map(({ icon, id, label }) => {
                    const Icon = detailsIcons[icon]
                    return (
                      <li key={id}>
                        <IconButton
                          label={label}
                          onClick={() => {
                            setTab(id)
                            detailsPanel.toggle()
                          }}
                          tooltipSide="left"
                        >
                          <Icon aria-hidden="true" />
                        </IconButton>
                      </li>
                    )
                  })}
                </Stack>
              </Stack>
            </SidePanel>
          ) : null}
          <RecordPreviewView
            {...details}
            description={conversation?.inbox}
            onOpenChange={setPreviewOpen}
            open={previewOpen}
            title={conversation?.contact.name}
          />
        </Stack>
      </PageFrame>
    )
  },
})
