import { SparkleIcon } from '@phosphor-icons/react'
import { ChatEmptyState } from '@tc96/patterns/chat/conversation/chat-states'
import { List } from '@tc96/patterns/list/composition/list/list'
import { Container } from '@tc96/primitives/container'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { Stack } from '@tc96/primitives/stack'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@tc96/primitives/tabs'
import type { ReactElement } from 'react'
import type { ChatThreadLabels, ChatThreadStarter } from './types'

export interface ChatThreadStarterViewProps {
  /** Disables the control. */
  disabled: boolean
  /** Texts the component shows; any key left out keeps its English default. */
  labels: ChatThreadLabels
  /** Called with the prompt the user picked from the starters. */
  onPrompt: (prompt: string) => void
  /** Prompt shortcuts of the starter view, grouped by category. */
  starters: readonly ChatThreadStarter[]
}

/** Starter view shown when the thread has no messages: prompt shortcuts grouped by category. Picking one reports the prompt; it never sends it. */
export function ChatThreadStarterView({
  disabled,
  labels,
  onPrompt,
  starters,
}: Readonly<ChatThreadStarterViewProps>): ReactElement {
  const first = starters[0]
  return (
    <Stack data-slot="ai-chat-starter" gap="0">
      <ChatEmptyState
        description={labels.starterDescription}
        icon={<SparkleIcon aria-hidden="true" />}
        title={labels.starterTitle}
      />
      {first ? (
        <Container
          padded={false}
          render={<Tabs defaultValue={first.id} />}
          size="sm"
        >
          <ScrollArea>
            <Stack align="center" className="min-w-fit">
              <TabsList aria-label={labels.starterCategories} size="sm">
                {starters.map((starter) => (
                  <TabsTab key={starter.id} value={starter.id}>
                    {starter.icon}
                    {starter.label}
                  </TabsTab>
                ))}
              </TabsList>
            </Stack>
          </ScrollArea>
          {starters.map((starter) => (
            <TabsPanel key={starter.id} value={starter.id}>
              <ul>
                {starter.prompts.map((prompt) => (
                  <li key={prompt}>
                    <List
                      render={
                        <button
                          disabled={disabled}
                          onClick={() => onPrompt(prompt)}
                          type="button"
                        />
                      }
                      title={prompt}
                      variant="plain"
                    />
                  </li>
                ))}
              </ul>
            </TabsPanel>
          ))}
        </Container>
      ) : null}
    </Stack>
  )
}
