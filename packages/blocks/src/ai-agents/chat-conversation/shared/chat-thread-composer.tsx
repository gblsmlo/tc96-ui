import {
  BrainIcon,
  GlobeIcon,
  MicrophoneIcon,
  StopIcon,
} from '@phosphor-icons/react'
import type { ComposerValue } from '@tc96/patterns/composer/composer'
import { Button } from '@tc96/primitives/button'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { Toggle } from '@tc96/primitives/toggle'
import { type ReactElement, useState } from 'react'
import { ChatComposer } from '../../shared/chat-composer/chat-composer'
import type {
  ChatAttachAction,
  ChatChip,
  ChatModel,
} from '../../shared/chat-composer/types'
import type { ChatThreadLabels } from './types'

export interface ChatThreadComposerProps {
  /** Entries of the attach menu, grouped by kind. */
  attachActions: readonly ChatAttachAction[]
  /** Context items attached to the draft, shown as removable chips. */
  chips: readonly ChatChip[]
  /** Disables the control. */
  disabled: boolean
  /** Whether extended thinking is on. */
  extendedThinking?: boolean | undefined
  /** Texts the component shows; any key left out keeps its English default. */
  labels: ChatThreadLabels
  /** Whether voice input is listening. */
  listening?: boolean | undefined
  /** Id of the selected model. */
  model?: string | undefined
  /** Models the model menu offers. */
  models: readonly ChatModel[]
  /** Called with the id of the attach action the user picked. */
  onAttach?: ((actionId: string) => void) | undefined
  /** Called with the id of the context chip the user removes. */
  onChipRemove?: ((chipId: string) => void) | undefined
  /** Called with the new extended thinking state when the user toggles it. */
  onExtendedThinkingChange?: ((enabled: boolean) => void) | undefined
  /** Called with the new listening state when the user toggles voice input. */
  onListeningChange?: ((listening: boolean) => void) | undefined
  /** Called with the id of the model the user picks. */
  onModelChange?: ((modelId: string) => void) | undefined
  /** Called with the draft text and its context when the user sends. */
  onSend: (text: string) => void
  /** Called when the user stops the answer. */
  onStop?: (() => void) | undefined
  /** Called with the new web search state when the user toggles it. */
  onWebSearchChange?: ((enabled: boolean) => void) | undefined
  /** The assistant is answering; the composer shows stop instead of send. */
  responding: boolean
  /** Whether web search is on. */
  webSearch?: boolean | undefined
}

/** Docked composer of the copilot: the draft input, context chips, attach menu, web search and extended thinking toggles, model menu and send or stop button. Keeps only the draft text; every action is a callback. */
export function ChatThreadComposer({
  attachActions,
  chips,
  disabled,
  extendedThinking = false,
  labels,
  listening = false,
  model,
  models,
  onAttach,
  onChipRemove,
  onExtendedThinkingChange,
  onListeningChange,
  onModelChange,
  onSend,
  onStop,
  onWebSearchChange,
  responding,
  webSearch = false,
}: Readonly<ChatThreadComposerProps>): ReactElement {
  const [draft, setDraft] = useState<ComposerValue>([])

  return (
    <Stack data-slot="ai-chat-composer">
      <ChatComposer
        attachActions={attachActions}
        chips={chips}
        draft={draft}
        endTools={
          onListeningChange ? (
            <Toggle
              aria-label={labels.microphone}
              onPressedChange={onListeningChange}
              pressed={listening}
              size="sm"
            >
              <MicrophoneIcon aria-hidden="true" />
              {listening ? (
                <span aria-hidden="true">{labels.listening}</span>
              ) : null}
            </Toggle>
          ) : null
        }
        labels={labels}
        model={model}
        models={models}
        onAttach={onAttach}
        onChipRemove={onChipRemove}
        onDraftChange={setDraft}
        onModelChange={onModelChange}
        onSend={onSend}
        submit={
          responding && onStop ? (
            <Button
              aria-label={labels.stop}
              onClick={onStop}
              size="icon-sm"
              variant="outline"
            >
              <StopIcon aria-hidden="true" />
            </Button>
          ) : undefined
        }
        submitDisabled={responding || disabled}
        tools={
          <>
            {onWebSearchChange ? (
              <Toggle
                onPressedChange={onWebSearchChange}
                pressed={webSearch}
                size="sm"
              >
                <GlobeIcon aria-hidden="true" />
                <span className="max-sm:sr-only">{labels.webSearch}</span>
              </Toggle>
            ) : null}
            {onExtendedThinkingChange ? (
              <Toggle
                onPressedChange={onExtendedThinkingChange}
                pressed={extendedThinking}
                size="sm"
              >
                <BrainIcon aria-hidden="true" />
                <span className="max-sm:sr-only">
                  {labels.extendedThinking}
                </span>
              </Toggle>
            ) : null}
          </>
        }
      />
      <Text align="center" foreground="muted" render={<p />} size="xs">
        {labels.disclaimer}
      </Text>
    </Stack>
  )
}
