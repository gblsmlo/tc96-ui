'use client'

import { usePatternTexts } from '@tc96/patterns/locale/use-pattern-texts'
import { useMediaQuery } from '@tc96/primitives/hooks/use-media-query'
import { AssistantPanel } from '@tc96/patterns/chat/assistant/composition/assistant-panel/assistant-panel'
import { assistantDefaultTexts } from '@tc96/patterns/chat/assistant/core'
import { Sheet, SheetPopup } from '@tc96/primitives/sheet'
import type { ReactElement } from 'react'
import type { FlowAssistantConfig, FlowPageLabels } from './types'
import type { FlowPageState } from './use-flow-page-state'

export interface FlowAssistantProps {
  /** Messages, suggestions and handlers of the assistant. */
  assistant: FlowAssistantConfig
  /** Resolved page labels. */
  labels: FlowPageLabels
  /** Page state that holds whether the assistant is expanded. */
  state: FlowPageState
}

/** The AI assistant of a flow page: a floating or docked `AssistantPanel` on wide screens and a full-screen `Sheet` on narrow ones. Renders nothing while the assistant is closed. */
export function FlowAssistant({
  assistant,
  labels,
  state,
}: Readonly<FlowAssistantProps>): ReactElement | null {
  const wide = useMediaQuery('md')
  const texts = usePatternTexts('assistant', assistantDefaultTexts)
  if (!assistant.open) return null

  const panel = (
    <AssistantPanel
      description={assistant.description}
      expanded={state.assistantExpanded}
      greeting={assistant.greeting}
      labels={labels.assistant}
      messages={assistant.messages}
      onEnd={() => assistant.onOpenChange(false)}
      onExpandedChange={wide ? state.setAssistantExpanded : undefined}
      onNewChat={assistant.onNewChat}
      onRetry={assistant.onRetry}
      onSend={assistant.onSend}
      onSuggestion={assistant.onSuggestion}
      placeholder={labels.assistantPlaceholder}
      placement={wide ? 'floating' : 'docked'}
      suggestions={assistant.suggestions}
      typing={assistant.typing}
    />
  )

  if (wide) return panel
  return (
    <Sheet onOpenChange={assistant.onOpenChange} open>
      <SheetPopup
        aria-label={labels.assistant?.title ?? texts.labels.title}
        className="h-full w-full max-w-none p-0"
        data-slot="flow-assistant-fullscreen"
        showCloseButton={false}
      >
        {panel}
      </SheetPopup>
    </Sheet>
  )
}
