import {
  ArrowClockwiseIcon,
  ArrowUpIcon,
  CaretDownIcon,
  CaretUpDownIcon,
  CaretUpIcon,
  ChatCircleIcon,
  ChatsIcon,
  CopyIcon,
  DotsThreeIcon,
  GlobeIcon,
  NotePencilIcon,
  PlusIcon,
  PushPinIcon,
  PushPinSlashIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  XIcon,
} from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import { getInitials } from '@tc96/core/helpers/initials'
import {
  chatConversation1Labels,
  chatConversation2Labels,
} from '@tc96/locales/pt-BR/blocks/ai-agents/chat-conversation'
import { chatInit4Labels } from '@tc96/locales/pt-BR/blocks/ai-agents/chat-init'
import {
  AppShell,
  AppShellMain,
  AppShellMainBody,
  AppShellMainHeader,
  AppShellNav,
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarHeader,
  AppShellWorkspaceSwitcher,
  ChatConversation,
  ChatMessage,
  ChatMessageText,
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerSubmit,
  type ComposerValue,
  getComposerText,
  PageFrame,
  RecordGroup,
  RecordGroupAction,
  RecordGroupActionMenu,
  RecordGroupItem,
  SidePanel,
  useChatScroll,
} from '@tc96/patterns'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { Card, CardPanel } from '@tc96/primitives/card'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import { Container } from '@tc96/primitives/container'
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
import { ScrollArea } from '@tc96/primitives/scroll-area'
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
import { Toggle } from '@tc96/primitives/toggle'
import { type ReactNode, type RefObject, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import preview from '../../../../.storybook/preview'
import {
  attachActions,
  type ChatChip,
  chatConnectors,
  chatModels,
  platformActions,
} from '../fixtures/chat-composer.tsx'
import {
  type AgentMessage,
  agents,
  copilotChips,
  copilotMessages,
  copilotReply,
  exchange,
  type RunStep,
  type ThreadMessage,
  type UserMessage,
} from './fixtures/chat-conversation-1.tsx'
import {
  type Chat,
  type ChatGrouping,
  chatGroups,
  copilotChatActions,
  copilotChats,
  copilotLinks,
  copilotThreads,
  genericAnswer,
  navigation,
  newChatFields,
  workspaces,
} from './fixtures/chat-conversation-2.tsx'

/** A conversation with an assistant: the questions, the answers with their steps and sources, and the composer docked under them. */
const meta = preview.meta({
  component: ChatConversation,
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  title: 'Blocks/AI & Agents/Chat Conversation',
})

function CopilotComposer({
  chips: firstChips = [],
  connectable = false,
  draft,
  inputRef,
  labels,
  menuSide,
  onDraftChange,
  onSend,
  tools,
}: Readonly<{
  chips?: readonly ChatChip[]
  connectable?: boolean
  draft: ComposerValue
  inputRef: RefObject<HTMLDivElement | null>
  labels: Pick<
    typeof chatInit4Labels,
    | 'attach'
    | 'chips'
    | 'model'
    | 'prompt'
    | 'promptPlaceholder'
    | 'removeChip'
    | 'send'
  >
  menuSide: 'bottom' | 'top'
  onDraftChange: (draft: ComposerValue) => void
  onSend: (text: string) => void
  tools?: ReactNode
}>) {
  const [chips, setChips] = useState(firstChips)
  const [connectors, setConnectors] = useState(chatConnectors)
  const [model, setModel] = useState('atlas-pro')
  return (
    <Composer
      onSubmit={(value) => {
        const text = getComposerText(value).trim()
        if (!text) return
        onDraftChange([])
        onSend(text)
      }}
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
                  setChips(chips.filter(({ id }) => id !== chip.id))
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
              side={menuSide}
            >
              {attachActions.map(({ chip, icon, id, label }) => (
                <MenuItem
                  key={id}
                  onClick={() =>
                    setChips(chips.includes(chip) ? chips : [...chips, chip])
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
                    <MenuGroupLabel>
                      {chatInit4Labels.connectors}
                    </MenuGroupLabel>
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
          {tools}
        </ComposerActionGroup>
        <ComposerActionGroup align="end">
          <Menu>
            <MenuTrigger render={<Button size="sm" variant="ghost" />}>
              <span className="sr-only">{labels.model}</span>
              {chatModels.find(({ id }) => id === model)?.label}
              <CaretUpDownIcon aria-hidden="true" />
            </MenuTrigger>
            <MenuPopup align="end" className="min-w-56" side={menuSide}>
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

function Question({ message }: Readonly<{ message: UserMessage }>) {
  return (
    <ChatMessage side="outgoing">
      {message.chips ? (
        <Stack
          aria-label={chatConversation1Labels.chips}
          direction="row"
          gap="1"
          render={<ul />}
          wrap
        >
          {message.chips.map((chip) => (
            <Badge
              className="max-w-full"
              key={chip.id}
              render={<li />}
              size="large"
              variant="outline"
            >
              {chip.icon}
              <Text foreground="inherit" size="sm" truncate>
                {chip.label}
              </Text>
            </Badge>
          ))}
        </Stack>
      ) : null}
      <ChatMessageText text={message.text} />
    </ChatMessage>
  )
}

function Run({
  label,
  steps,
}: Readonly<{ label: string; steps: readonly RunStep[] }>) {
  const [open, setOpen] = useState(false)
  return (
    <Collapsible onOpenChange={setOpen} open={open}>
      <CollapsibleTrigger
        render={<Button className="-ms-2.5" size="sm" variant="ghost" />}
      >
        {label}
        {open ? (
          <CaretUpIcon aria-hidden="true" />
        ) : (
          <CaretDownIcon aria-hidden="true" />
        )}
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <Stack className="py-2" gap="3" render={<ol />}>
          {steps.map((step) => (
            <Stack
              align="start"
              direction="row"
              gap="2"
              key={step.id}
              render={<li />}
            >
              <Text className="pt-0.5" foreground="muted">
                {step.icon}
              </Text>
              <Stack className="min-w-0 flex-1" gap="1">
                <Stack className="gap-x-2" direction="row" gap="0" wrap>
                  <Text size="sm">{step.title}</Text>
                  <Text foreground="muted" size="sm">
                    {step.result}
                  </Text>
                </Stack>
                {step.call ? (
                  <ScrollArea>
                    <Text
                      family="mono"
                      foreground="muted"
                      render={<pre />}
                      size="xs"
                    >
                      <code>{step.call}</code>
                    </Text>
                  </ScrollArea>
                ) : null}
              </Stack>
            </Stack>
          ))}
        </Stack>
      </CollapsiblePanel>
    </Collapsible>
  )
}

function Answer({ message }: Readonly<{ message: AgentMessage }>) {
  const { agent, code, paragraphs, run, sources } = message
  const [feedback, setFeedback] = useState(message.feedback)
  return (
    <ChatMessage
      author={agent.name}
      avatar={
        <Avatar aria-hidden="true">
          <AvatarImage alt="" src={agent.avatar} />
          <AvatarFallback>{getInitials(agent.name)}</AvatarFallback>
        </Avatar>
      }
      avatarAlign="author"
      bubble={false}
      footer={
        <Stack align="center" direction="row" gap="1" render={<fieldset />}>
          <legend className="sr-only">
            {chatConversation1Labels.messageActions(agent.name)}
          </legend>
          <Button
            aria-label={chatConversation1Labels.copy}
            size="icon-sm"
            variant="ghost"
          >
            <CopyIcon aria-hidden="true" />
          </Button>
          <Button
            aria-label={chatConversation1Labels.regenerate}
            size="icon-sm"
            variant="ghost"
          >
            <ArrowClockwiseIcon aria-hidden="true" />
          </Button>
          <Toggle
            aria-label={chatConversation1Labels.like}
            onPressedChange={(pressed) =>
              setFeedback(pressed ? 'up' : undefined)
            }
            pressed={feedback === 'up'}
            size="sm"
          >
            <ThumbsUpIcon aria-hidden="true" />
          </Toggle>
          <Toggle
            aria-label={chatConversation1Labels.dislike}
            onPressedChange={(pressed) =>
              setFeedback(pressed ? 'down' : undefined)
            }
            pressed={feedback === 'down'}
            size="sm"
          >
            <ThumbsDownIcon aria-hidden="true" />
          </Toggle>
        </Stack>
      }
      side="incoming"
    >
      <Stack gap="3">
        {run ? (
          <Run
            label={chatConversation1Labels.run(run.steps.length, run.seconds)}
            steps={run.steps}
          />
        ) : null}
        {paragraphs.map((paragraph) => (
          <ChatMessageText key={paragraph} text={paragraph} />
        ))}
        {code ? (
          <Card
            density="compact"
            render={
              <figure
                aria-label={chatConversation1Labels.code(code.language)}
              />
            }
          >
            <CardPanel>
              <Stack>
                <Stack align="center" direction="row" justify="between">
                  <Text aria-hidden="true" foreground="muted" size="sm">
                    {chatConversation1Labels.code(code.language)}
                  </Text>
                  <Button
                    aria-label={chatConversation1Labels.copyCode}
                    size="icon-sm"
                    variant="ghost"
                  >
                    <CopyIcon aria-hidden="true" />
                  </Button>
                </Stack>
                <ScrollArea>
                  <Text
                    family="mono"
                    leading="relaxed"
                    render={<pre />}
                    size="xs"
                  >
                    <code>{code.code}</code>
                  </Text>
                </ScrollArea>
              </Stack>
            </CardPanel>
          </Card>
        ) : null}
        {sources ? (
          <Stack
            aria-label={chatConversation1Labels.sources}
            direction="row"
            gap="1"
            render={<ol />}
            wrap
          >
            {sources.map((source, index) => (
              <li className="flex max-w-full" key={source.id}>
                <Badge
                  className="max-w-full"
                  render={
                    <a
                      aria-label={source.title}
                      href={source.href}
                      rel="noreferrer"
                      target="_blank"
                    />
                  }
                  size="large"
                  variant="secondary"
                >
                  <Text aria-hidden="true" foreground="muted" size="sm">
                    {index + 1}
                  </Text>
                  <Text size="sm" truncate>
                    {source.title}
                  </Text>
                </Badge>
              </li>
            ))}
          </Stack>
        ) : null}
      </Stack>
    </ChatMessage>
  )
}

function Thread({
  messages,
  onSend,
}: Readonly<{
  messages: readonly ThreadMessage[]
  onSend: (text: string) => void
}>) {
  const scroll = useChatScroll({ itemCount: messages.length })
  const inputRef = useRef<HTMLDivElement>(null)
  const [draft, setDraft] = useState<ComposerValue>([])
  const [webSearch, setWebSearch] = useState(false)
  return (
    <>
      <ChatConversation
        jumpLabel={chatConversation1Labels.jump}
        label={chatConversation1Labels.conversation}
        scroll={scroll}
      >
        <Container
          padded={false}
          render={<Stack className="pt-6" gap="6" />}
          size="md"
        >
          {messages.map((message) =>
            message.role === 'user' ? (
              <Question key={message.id} message={message} />
            ) : (
              <Answer key={message.id} message={message} />
            ),
          )}
        </Container>
      </ChatConversation>
      <div className="shrink-0 px-4 pt-2">
        <Container padded={false} render={<Stack />} size="md">
          <CopilotComposer
            chips={copilotChips}
            draft={draft}
            inputRef={inputRef}
            labels={chatConversation1Labels}
            menuSide="top"
            onDraftChange={setDraft}
            onSend={(text) => {
              scroll.atBottomRef.current = true
              onSend(text)
            }}
            tools={
              <Toggle
                onPressedChange={setWebSearch}
                pressed={webSearch}
                size="sm"
              >
                <GlobeIcon aria-hidden="true" />
                <span className="max-sm:sr-only">
                  {chatConversation1Labels.webSearch}
                </span>
              </Toggle>
            }
          />
          <Text align="center" foreground="muted" render={<p />} size="xs">
            {chatConversation1Labels.disclaimer}
          </Text>
        </Container>
      </div>
    </>
  )
}

function ChatsPanel({
  activeChatId,
  chats,
  groupBy,
  onChatAction,
  onChatOpen,
  onGroupByChange,
  onLeave,
}: Readonly<{
  activeChatId: string | undefined
  chats: readonly Chat[]
  groupBy: ChatGrouping
  onChatAction: (actionId: string, chatId: string) => void
  onChatOpen: (chatId: string | undefined) => void
  onGroupByChange: (groupBy: ChatGrouping) => void
  onLeave?: () => void
}>) {
  const groups = [
    {
      chats: chats.filter(({ pinned }) => pinned),
      id: 'pinned',
      label: chatConversation2Labels.pinned,
    },
    ...chatGroups[groupBy].map(({ id, label }) => ({
      chats: chats.filter(
        (chat) => !chat.pinned && chat.groups[groupBy] === id,
      ),
      id: `${groupBy}-${id}`,
      label,
    })),
  ].filter((group) => group.chats.length > 0)
  return (
    <Stack aria-label={chatConversation2Labels.chats} render={<nav />}>
      <RecordGroup>
        <RecordGroupItem
          active={activeChatId === undefined}
          leading={<NotePencilIcon aria-hidden="true" />}
          onClick={() => {
            onChatOpen(undefined)
            onLeave?.()
          }}
          title={chatConversation2Labels.newChat}
        />
        {copilotLinks.map(({ href, icon, id, label }) => (
          <RecordGroupItem
            href={href}
            key={id}
            leading={icon}
            onClick={onLeave}
            title={label}
          />
        ))}
      </RecordGroup>
      {groups.map((group) => (
        <RecordGroup
          actions={
            <Menu>
              <MenuTrigger
                render={
                  <RecordGroupAction
                    icon={DotsThreeIcon}
                    label={chatConversation2Labels.groupSettings(group.label)}
                  />
                }
              />
              <MenuPopup align="end">
                <MenuGroup>
                  <MenuGroupLabel>
                    {chatConversation2Labels.groupBy}
                  </MenuGroupLabel>
                  <MenuRadioGroup
                    onValueChange={onGroupByChange}
                    value={groupBy}
                  >
                    <MenuRadioItem closeOnClick value="folder">
                      {chatConversation2Labels.groupByFolder}
                    </MenuRadioItem>
                    <MenuRadioItem closeOnClick value="date">
                      {chatConversation2Labels.groupByDate}
                    </MenuRadioItem>
                    <MenuRadioItem closeOnClick value="status">
                      {chatConversation2Labels.groupByStatus}
                    </MenuRadioItem>
                    <MenuSeparator />
                    <MenuRadioItem closeOnClick value="none">
                      {chatConversation2Labels.groupByNone}
                    </MenuRadioItem>
                  </MenuRadioGroup>
                </MenuGroup>
              </MenuPopup>
            </Menu>
          }
          actionsOnHover
          key={group.id}
          title={group.label}
        >
          <Stack gap="1" render={<ul />}>
            {group.chats.map((chat) => (
              <li key={chat.id}>
                <RecordGroupItem
                  active={chat.id === activeChatId}
                  href={chat.href}
                  onClick={(event) => {
                    event.preventDefault()
                    onChatOpen(chat.id)
                    onLeave?.()
                  }}
                  title={chat.title}
                  trailing={
                    <RecordGroupActionMenu
                      icon={DotsThreeIcon}
                      items={[
                        {
                          icon: chat.pinned ? PushPinSlashIcon : PushPinIcon,
                          id: 'pin',
                          label: chat.pinned
                            ? chatConversation2Labels.unpin
                            : chatConversation2Labels.pin,
                        },
                        ...copilotChatActions,
                      ]}
                      label={chatConversation2Labels.chatActions(chat.title)}
                      onSelect={(actionId) => onChatAction(actionId, chat.id)}
                    />
                  }
                  trailingOnHover
                />
              </li>
            ))}
          </Stack>
        </RecordGroup>
      ))}
    </Stack>
  )
}

function NewChat({
  chats,
  onChatAction,
  onChatOpen,
  onSend,
}: Readonly<{
  chats: readonly Chat[]
  onChatAction: (actionId: string, chatId: string) => void
  onChatOpen: (chatId: string) => void
  onSend: (text: string) => void
}>) {
  const inputRef = useRef<HTMLDivElement>(null)
  const [draft, setDraft] = useState<ComposerValue>([])
  const [expanded, setExpanded] = useState(false)
  const writePrompt = (prompt: string) => {
    flushSync(() => setDraft([{ text: prompt, type: 'text' }]))
    const input = inputRef.current
    input?.focus()
    if (input instanceof HTMLTextAreaElement)
      input.setSelectionRange(input.value.length, input.value.length)
  }
  return (
    <section
      aria-labelledby="new-chat-title"
      className="px-4 pt-[max(--spacing(10),18svh)] pb-10"
    >
      <Stack className="mx-auto w-full max-w-2xl gap-10" gap="0">
        <Stack gap="6">
          <Text
            className="text-balance"
            family="heading"
            id="new-chat-title"
            render={<h1 />}
            size="2xl"
            tracking="tight"
            weight="semibold"
          >
            {chatInit4Labels.title}
          </Text>
          <Stack gap="4">
            <CopilotComposer
              connectable
              draft={draft}
              inputRef={inputRef}
              labels={chatInit4Labels}
              menuSide="bottom"
              onDraftChange={setDraft}
              onSend={onSend}
            />
            <Stack
              aria-label={chatInit4Labels.actions}
              direction="row"
              render={<ul />}
              wrap
            >
              {platformActions.map(({ icon, id, label, prompt }) => (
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
        <RecordGroup
          collapsible={false}
          footer={
            chats.length > 5 ? (
              <Button
                onClick={() => setExpanded(!expanded)}
                size="sm"
                variant="secondary"
              >
                {expanded ? chatInit4Labels.showLess : chatInit4Labels.showMore}
              </Button>
            ) : undefined
          }
          title={chatInit4Labels.history}
        >
          <ScrollArea
            className="-mx-2 h-auto w-auto"
            contentProps={{ className: 'px-2' }}
            scrollFade
            viewportProps={{
              'aria-label': chatInit4Labels.history,
              className: 'max-h-80',
            }}
          >
            <Stack gap="1" render={<ul />}>
              {(expanded ? chats : chats.slice(0, 5)).map((chat) => (
                <li key={chat.id}>
                  <RecordGroupItem
                    href={chat.href}
                    leading={<ChatCircleIcon aria-hidden="true" />}
                    meta={
                      <time className="tabular-nums" dateTime={chat.createdAt}>
                        {formatDate(new Date(chat.createdAt), 'day', {
                          locale: 'pt-BR',
                          timeZone: 'America/Sao_Paulo',
                        })}
                      </time>
                    }
                    onClick={(event) => {
                      event.preventDefault()
                      onChatOpen(chat.id)
                    }}
                    title={chat.title}
                    trailing={
                      <RecordGroupActionMenu
                        icon={DotsThreeIcon}
                        items={copilotChatActions}
                        label={chatInit4Labels.conversationActions(chat.title)}
                        onSelect={(actionId) => onChatAction(actionId, chat.id)}
                      />
                    }
                  />
                </li>
              ))}
            </Stack>
          </ScrollArea>
        </RecordGroup>
      </Stack>
    </section>
  )
}

/** For a page that holds one conversation with agents, each answer with its steps, its code and its sources. */
export const ChatConversation1 = meta.story({
  name: 'ChatConversation1',
  render: function Render() {
    const [messages, setMessages] =
      useState<readonly ThreadMessage[]>(copilotMessages)
    return (
      <Stack
        className="h-svh min-h-160 pb-4"
        gap="0"
        render={<section aria-labelledby="chat-title" />}
      >
        <h2 className="sr-only" id="chat-title">
          {chatConversation1Labels.title}
        </h2>
        <Thread
          messages={messages}
          onSend={(text) =>
            setMessages([
              ...messages,
              ...exchange(
                `sent-${messages.length}`,
                agents.data,
                text,
                copilotReply(text),
              ),
            ])
          }
        />
      </Stack>
    )
  },
})

/** For a copilot inside an app, with the other conversations of the person beside the open one. */
export const ChatConversation2 = meta.story({
  name: 'ChatConversation2',
  parameters: { docs: { source: { inlineLimit: 700 } } },
  render: function Render() {
    const [activeChatId, setActiveChatId] = useState<string | undefined>(
      'churn',
    )
    const [chats, setChats] = useState<readonly Chat[]>(copilotChats)
    const [chatsOpen, setChatsOpen] = useState(false)
    const [groupBy, setGroupBy] = useState<ChatGrouping>('date')
    const [threads, setThreads] = useState(copilotThreads)
    const active = chats.find(({ id }) => id === activeChatId)
    const messages = active
      ? (threads[active.id] ??
        exchange(active.id, agents.data, active.title, genericAnswer))
      : []
    const applyAction = (actionId: string, chatId: string) => {
      if (actionId === 'pin')
        setChats(
          chats.map((chat) =>
            chat.id === chatId ? { ...chat, pinned: !chat.pinned } : chat,
          ),
        )
      if (actionId === 'delete') {
        setChats(chats.filter(({ id }) => id !== chatId))
        if (chatId === activeChatId) setActiveChatId(undefined)
      }
    }
    const send = (text: string) => {
      const id = active?.id ?? `chat-${chats.length + 1}`
      if (!active) {
        setChats([
          { ...newChatFields, href: `#${id}`, id, title: text },
          ...chats,
        ])
        setActiveChatId(id)
      }
      setThreads({
        ...threads,
        [id]: [
          ...messages,
          ...exchange(
            `${id}-${messages.length}`,
            agents.data,
            text,
            copilotReply(text),
          ),
        ],
      })
    }
    const panel = {
      activeChatId,
      chats,
      groupBy,
      onChatAction: applyAction,
      onChatOpen: setActiveChatId,
      onGroupByChange: setGroupBy,
    }
    return (
      <AppShell>
        <AppShellSidebar>
          <AppShellSidebarHeader>
            <AppShellWorkspaceSwitcher
              workspaceId="north"
              workspaces={workspaces}
            />
          </AppShellSidebarHeader>
          <AppShellSidebarContent>
            <AppShellNav groups={navigation} />
          </AppShellSidebarContent>
        </AppShellSidebar>
        <AppShellMain>
          <AppShellMainHeader
            breadcrumbs={[
              { href: '#conversas', label: chatConversation2Labels.title },
              { label: active?.title ?? chatConversation2Labels.newChat },
            ]}
          />
          <AppShellMainBody padded={false} scrollArea={false}>
            <PageFrame>
              <Stack className="min-h-0 flex-1" direction="row" gap="0">
                <SidePanel
                  className="hidden @4xl/page-frame:flex"
                  defaultSize={288}
                  resize={{
                    label: chatConversation2Labels.chats,
                    maxSize: 400,
                  }}
                  side="left"
                >
                  <ChatsPanel {...panel} />
                </SidePanel>
                <Stack className="min-h-0 min-w-0 flex-1" gap="0">
                  <Stack
                    align="center"
                    className="shrink-0 px-2 pt-2 @4xl/page-frame:hidden"
                    direction="row"
                    justify="between"
                  >
                    <Sheet onOpenChange={setChatsOpen} open={chatsOpen}>
                      <SheetTrigger
                        render={<Button size="sm" variant="ghost" />}
                      >
                        <ChatsIcon aria-hidden="true" />
                        {chatConversation2Labels.chats}
                      </SheetTrigger>
                      <SheetPopup
                        closeProps={{
                          'aria-label': chatConversation2Labels.closeChats,
                        }}
                        side="left"
                      >
                        <SheetHeader>
                          <SheetTitle>
                            {chatConversation2Labels.chats}
                          </SheetTitle>
                        </SheetHeader>
                        <SheetPanel>
                          <ChatsPanel
                            {...panel}
                            onLeave={() => setChatsOpen(false)}
                          />
                        </SheetPanel>
                      </SheetPopup>
                    </Sheet>
                    <Button
                      aria-label={chatConversation2Labels.newChat}
                      onClick={() => setActiveChatId(undefined)}
                      size="icon-sm"
                      variant="ghost"
                    >
                      <NotePencilIcon aria-hidden="true" />
                    </Button>
                  </Stack>
                  {active ? (
                    <Stack
                      className="min-h-0 flex-1 pb-4"
                      gap="0"
                      render={<section aria-labelledby="chat-title" />}
                    >
                      <h2 className="sr-only" id="chat-title">
                        {active.title}
                      </h2>
                      <Thread
                        key={active.id}
                        messages={messages}
                        onSend={send}
                      />
                    </Stack>
                  ) : (
                    <ScrollArea className="min-h-0 flex-1">
                      <NewChat
                        chats={chats}
                        onChatAction={applyAction}
                        onChatOpen={setActiveChatId}
                        onSend={send}
                      />
                    </ScrollArea>
                  )}
                </Stack>
              </Stack>
            </PageFrame>
          </AppShellMainBody>
        </AppShellMain>
      </AppShell>
    )
  },
})
