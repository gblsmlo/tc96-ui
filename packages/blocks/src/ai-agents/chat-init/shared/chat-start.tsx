import type { ComposerValue } from '@tc96/patterns/composer/composer'
import { cn } from '@tc96/utils'
import {
  type ReactElement,
  type ReactNode,
  useId,
  useRef,
  useState,
} from 'react'
import { flushSync } from 'react-dom'
import { ChatComposer } from '../../shared/chat-composer/chat-composer'
import { ChatActions } from './chat-actions'
import type { ChatAction, ChatStartLabels, ChatStartOptions } from './types'

export interface ChatStartProps extends ChatStartOptions {
  /** Actions under the composer, in display order; picking one writes its prompt in the composer and never sends it. */
  actions?: readonly ChatAction[]
  /** Accessible name of the list of actions. */
  actionsLabel?: string
  /** What the screen offers under the composer and the actions. */
  children?: ReactNode
  /** Texts of the screen. */
  labels: ChatStartLabels
  /** Value of `data-slot` on the root. */
  slot: string
  /** Draws what comes before the title, such as an alert; `focusComposer` puts the caret in the composer. */
  top?: (focusComposer: () => void) => ReactNode
}

/** The start of a conversation: a title and the composer, aligned to the start, with what the screen offers under them. */
export function ChatStart({
  actions = [],
  actionsLabel = '',
  children,
  className,
  labels,
  onSend,
  sending = false,
  slot,
  top,
  ...composerOptions
}: Readonly<ChatStartProps>): ReactElement {
  const titleId = useId()
  const [draft, setDraft] = useState<ComposerValue>([])
  const inputRef = useRef<HTMLDivElement>(null)

  function writePrompt({ prompt }: ChatAction) {
    // The caret can only go after the prompt once the prompt is in the DOM.
    flushSync(() => setDraft([{ text: prompt, type: 'text' }]))
    const input = inputRef.current
    input?.focus()
    if (input instanceof HTMLTextAreaElement)
      input.setSelectionRange(input.value.length, input.value.length)
  }

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        'flex flex-1 flex-col items-center bg-background px-4 pt-[max(--spacing(10),28svh)] pb-10',
        className,
      )}
      data-slot={slot}
    >
      <div className="flex w-full max-w-2xl flex-col">
        {top?.(() => inputRef.current?.focus())}
        <h1
          className="mb-6 text-balance font-heading font-semibold text-2xl tracking-tight"
          id={titleId}
        >
          {labels.title}
        </h1>
        <ChatComposer
          {...composerOptions}
          draft={draft}
          inputRef={inputRef}
          labels={labels}
          menuSide="bottom"
          onDraftChange={setDraft}
          onSend={onSend}
          submitDisabled={sending}
        />
        <ChatActions
          actions={actions}
          label={actionsLabel}
          onPick={writePrompt}
        />
        {children}
      </div>
    </section>
  )
}
