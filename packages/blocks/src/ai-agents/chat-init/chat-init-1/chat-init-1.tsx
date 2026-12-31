'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import type { ComposerValue } from '@tc96/patterns/composer/composer'
import { List } from '@tc96/patterns/list/composition/list/list'
import { cn } from '@tc96/utils'
import {
  type ReactElement,
  type ReactNode,
  useId,
  useRef,
  useState,
} from 'react'
import { ChatComposer } from '../../shared/chat-composer/chat-composer'
import { ChatHistory } from '../shared/chat-history'
import { defaultChatInit1Labels } from './labels'
import type { ChatInit1Props } from './types'

/** Chat home: a greeting, the composer that starts a conversation and, under it, the recent conversations to resume. Someone with no conversation sees suggestions in the same place; picking one writes it in the composer and never sends it. Controlled: the app creates the conversation in `onSend` and navigates to it. */
export function ChatInit1({
  className,
  conversationActions,
  conversations,
  error = false,
  labels: labelsOverride,
  locale: localeProp,
  onConversationAction,
  onRetry,
  onSend,
  pending = false,
  renderLink,
  sending = false,
  suggestions = [],
  timeZone,
  ...composerOptions
}: Readonly<ChatInit1Props>): ReactElement {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultChatInit1Labels, ...labelsOverride }
  const titleId = useId()
  const [draft, setDraft] = useState<ComposerValue>([])
  const inputRef = useRef<HTMLDivElement>(null)

  const showSuggestions =
    !pending && !error && conversations.length === 0 && suggestions.length > 0

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        'flex flex-1 flex-col items-center bg-background px-4 pt-[max(--spacing(10),18svh)] pb-10',
        className,
      )}
      data-slot="chat-init-1"
    >
      <div className="flex w-full max-w-2xl flex-col gap-8">
        <h1
          className="text-balance text-center font-heading font-semibold text-2xl tracking-tight"
          id={titleId}
        >
          {labels.greeting}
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
        <ChatHistory
          conversationActions={conversationActions}
          conversations={conversations}
          error={error}
          labels={labels}
          locale={locale}
          onConversationAction={onConversationAction}
          onRetry={onRetry}
          pending={pending}
          renderLink={renderLink}
          timeZone={timeZone}
          title={labels.recent}
        />
        {showSuggestions ? (
          <ChatInit1Rows title={labels.suggestions}>
            {suggestions.map((suggestion) => (
              <li key={suggestion.id}>
                <List
                  render={
                    <button
                      onClick={() => {
                        setDraft([{ text: suggestion.prompt, type: 'text' }])
                        inputRef.current?.focus()
                      }}
                      type="button"
                    />
                  }
                  title={suggestion.label}
                  variant="plain"
                />
              </li>
            ))}
          </ChatInit1Rows>
        ) : null}
      </div>
    </section>
  )
}

function ChatInit1Rows({
  children,
  title,
}: Readonly<{ children: ReactNode; title: string }>): ReactElement {
  const titleId = useId()
  return (
    <div className="flex flex-col gap-1">
      <h2 className="px-3 text-muted-foreground text-sm" id={titleId}>
        {title}
      </h2>
      <ul aria-labelledby={titleId} className="divide-y">
        {children}
      </ul>
    </div>
  )
}
