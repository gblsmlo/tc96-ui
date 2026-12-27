import {
  ArrowClockwiseIcon,
  BrainIcon,
  CaretDownIcon,
  CaretUpIcon,
  CopyIcon,
  FileTextIcon,
  MagnifyingGlassIcon,
  SparkleIcon,
  TerminalIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  WrenchIcon,
} from '@phosphor-icons/react'
import { getInitials } from '@tc96/core/helpers/initials'
import { ChatMessage } from '@tc96/patterns/chat/conversation/chat-message'
import { ChatMessageText } from '@tc96/patterns/chat/conversation/chat-message-text'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { Card, CardPanel } from '@tc96/primitives/card'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { Toggle } from '@tc96/primitives/toggle'
import { type ReactElement, useState } from 'react'
import { ChatChipLabel } from '../../shared/chat-composer/chat-chip-label'
import type {
  ChatThreadAgent,
  ChatThreadAssistantMessage,
  ChatThreadFeedback,
  ChatThreadLabels,
  ChatThreadStep,
  ChatThreadStepKind,
  ChatThreadUserMessage,
} from './types'

function paragraphs(text: string): string[] {
  return text
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean)
}

/** One user turn: the question text and its context chips. Renders what it gets. */
export function ChatThreadUserTurn({
  labels,
  message,
}: Readonly<{
  /** Texts the component shows; any key left out keeps its English default. */
  labels: ChatThreadLabels
  /** The message to render. */
  message: ChatThreadUserMessage
}>): ReactElement {
  const chips = message.chips ?? []
  return (
    <ChatMessage side="outgoing">
      {chips.length > 0 ? (
        <Stack
          aria-label={labels.chips}
          direction="row"
          gap="1"
          render={<ul />}
          wrap
        >
          {chips.map((chip) => (
            <li className="flex max-w-full" key={chip.id}>
              <Badge className="max-w-full" size="large" variant="outline">
                <ChatChipLabel chip={chip} />
              </Badge>
            </li>
          ))}
        </Stack>
      ) : null}
      <ChatMessageText text={message.text} />
    </ChatMessage>
  )
}

export interface ChatThreadAnswerProps {
  /** The agent that wrote the answer. */
  agent: ChatThreadAgent | undefined
  /** Name shown as the author of the answer. */
  author: string
  /** Texts the component shows; any key left out keeps its English default. */
  labels: ChatThreadLabels
  /** The message to render. */
  message: ChatThreadAssistantMessage
  /** Called with the id of the answer the user copies. */
  onCopy?: ((text: string, messageId: string) => void) | undefined
  /** Called with the id of the answer and the rating when the user rates it. */
  onFeedback?:
    | ((messageId: string, feedback: ChatThreadFeedback | null) => void)
    | undefined
  /** Called with the id of the answer the user regenerates. */
  onRegenerate?: ((messageId: string) => void) | undefined
  /** The last answer is still growing. */
  streaming: boolean
}

/** One assistant turn: the author, the answer text with its actions (copy, regenerate and feedback). Renders what it gets and never edits the text. */
export function ChatThreadAnswer({
  agent,
  author,
  labels,
  message,
  onCopy,
  onFeedback,
  onRegenerate,
  streaming,
}: Readonly<ChatThreadAnswerProps>): ReactElement {
  const sources = message.sources ?? []
  const showActions = !streaming && (onCopy || onRegenerate || onFeedback)
  const vote = (value: ChatThreadFeedback, pressed: boolean) =>
    onFeedback?.(message.id, pressed ? value : null)

  return (
    <ChatMessage
      author={author}
      avatar={<AnswerAvatar agent={agent} />}
      avatarAlign="author"
      bubble={false}
      footer={
        showActions ? (
          <Stack
            align="center"
            data-slot="ai-chat-answer-actions"
            direction="row"
            gap="1"
            render={<fieldset />}
          >
            <legend className="sr-only">{labels.messageActions(author)}</legend>
            {onCopy ? (
              <Button
                aria-label={labels.copy}
                onClick={() => onCopy(message.text, message.id)}
                size="icon-sm"
                variant="ghost"
              >
                <CopyIcon aria-hidden="true" />
              </Button>
            ) : null}
            {onRegenerate ? (
              <Button
                aria-label={labels.regenerate}
                onClick={() => onRegenerate(message.id)}
                size="icon-sm"
                variant="ghost"
              >
                <ArrowClockwiseIcon aria-hidden="true" />
              </Button>
            ) : null}
            {onFeedback ? (
              <>
                <Toggle
                  aria-label={labels.like}
                  onPressedChange={(pressed) => vote('up', pressed)}
                  pressed={message.feedback === 'up'}
                  size="sm"
                >
                  <ThumbsUpIcon aria-hidden="true" />
                </Toggle>
                <Toggle
                  aria-label={labels.dislike}
                  onPressedChange={(pressed) => vote('down', pressed)}
                  pressed={message.feedback === 'down'}
                  size="sm"
                >
                  <ThumbsDownIcon aria-hidden="true" />
                </Toggle>
              </>
            ) : null}
          </Stack>
        ) : undefined
      }
      side="incoming"
    >
      <Stack gap="3">
        {message.run ? (
          <Run
            label={labels.run(message.run.steps.length, message.run.seconds)}
            steps={message.run.steps}
          />
        ) : null}
        {paragraphs(message.text).map((part, index) => (
          <ChatMessageText key={`${message.id}-${index}`} text={part} />
        ))}
        {message.code ? (
          <Card
            data-slot="ai-chat-code"
            density="compact"
            render={<figure aria-label={labels.code(message.code.language)} />}
          >
            <CardPanel>
              <Stack>
                <Stack align="center" direction="row" justify="between">
                  <Text aria-hidden="true" foreground="muted" size="sm">
                    {labels.code(message.code.language)}
                  </Text>
                  {onCopy ? (
                    <Button
                      aria-label={labels.copyCode}
                      onClick={() =>
                        message.code && onCopy(message.code.code, message.id)
                      }
                      size="icon-sm"
                      variant="ghost"
                    >
                      <CopyIcon aria-hidden="true" />
                    </Button>
                  ) : null}
                </Stack>
                <ScrollArea>
                  <Text
                    family="mono"
                    leading="relaxed"
                    render={<pre />}
                    size="xs"
                  >
                    <code>{message.code.code}</code>
                  </Text>
                </ScrollArea>
              </Stack>
            </CardPanel>
          </Card>
        ) : null}
        {sources.length > 0 ? (
          <Stack
            aria-label={labels.sources}
            data-slot="ai-chat-sources"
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
                    // oxlint-disable-next-line jsx-a11y/anchor-has-content -- Badge puts the title of the source inside it
                    <a href={source.href} rel="noreferrer" target="_blank" />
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

function AnswerAvatar({
  agent,
}: Readonly<{ agent: ChatThreadAgent | undefined }>): ReactElement {
  return (
    <Avatar aria-hidden="true">
      {agent?.avatar ? <AvatarImage alt="" src={agent.avatar} /> : null}
      <AvatarFallback>
        {agent ? getInitials(agent.name) : <SparkleIcon aria-hidden="true" />}
      </AvatarFallback>
    </Avatar>
  )
}

const STEP_ICONS = {
  command: TerminalIcon,
  file: FileTextIcon,
  search: MagnifyingGlassIcon,
  thought: BrainIcon,
  tool: WrenchIcon,
} as const satisfies Record<ChatThreadStepKind, typeof TerminalIcon>

function Run({
  label,
  steps,
}: Readonly<{
  label: string
  steps: readonly ChatThreadStep[]
}>): ReactElement {
  const [open, setOpen] = useState(false)
  const Caret = open ? CaretUpIcon : CaretDownIcon
  return (
    <Collapsible data-slot="ai-chat-run" onOpenChange={setOpen} open={open}>
      <CollapsibleTrigger
        render={<Button className="-ms-2.5" size="sm" variant="ghost" />}
      >
        {label}
        <Caret aria-hidden="true" />
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <Stack className="py-2" gap="3" render={<ol />}>
          {steps.map((step) => (
            <RunStep key={step.id} step={step} />
          ))}
        </Stack>
      </CollapsiblePanel>
    </Collapsible>
  )
}

function RunStep({ step }: Readonly<{ step: ChatThreadStep }>): ReactElement {
  const Icon = STEP_ICONS[step.kind]
  return (
    <Stack align="start" direction="row" gap="2" render={<li />}>
      <Text className="pt-0.5" foreground="muted">
        <Icon aria-hidden="true" />
      </Text>
      <Stack className="min-w-0 flex-1" gap="1">
        <Stack className="gap-x-2" direction="row" gap="0" wrap>
          <Text size="sm">{step.title}</Text>
          {step.result ? (
            <Text foreground="muted" size="sm">
              {step.result}
            </Text>
          ) : null}
        </Stack>
        {step.call ? (
          <ScrollArea>
            <Text family="mono" foreground="muted" render={<pre />} size="xs">
              <code>{step.call}</code>
            </Text>
          </ScrollArea>
        ) : null}
      </Stack>
    </Stack>
  )
}
