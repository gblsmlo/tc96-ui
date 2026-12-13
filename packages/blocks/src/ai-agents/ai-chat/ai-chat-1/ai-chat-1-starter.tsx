import { Button } from '@tc96/primitives/button'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@tc96/primitives/tabs'
import type { ReactElement } from 'react'
import type { AiChat1Labels, AiChat1Starter } from './types'

export interface AiChat1StarterViewProps {
  /** Disables the control. */
  disabled: boolean
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: AiChat1Labels
  /** Called with the prompt the user picked from the starters. */
  onPrompt: (prompt: string) => void
  /** Prompt shortcuts of the starter view, grouped by category. */
  starters: readonly AiChat1Starter[]
}

/** Starter view shown when the thread has no messages: prompt shortcuts grouped by category. Picking one reports the prompt; it never sends it. */
export function AiChat1StarterView({
  disabled,
  labels,
  onPrompt,
  starters,
}: Readonly<AiChat1StarterViewProps>): ReactElement {
  const first = starters[0]
  return (
    <div
      className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-4 py-8"
      data-slot="ai-chat-starter"
    >
      <div className="flex flex-col gap-1 text-center">
        <p className="font-semibold text-2xl">{labels.starterTitle}</p>
        <p className="text-muted-foreground text-sm">
          {labels.starterDescription}
        </p>
      </div>
      {first ? (
        <Tabs className="items-center gap-4" defaultValue={first.id}>
          <TabsList aria-label={labels.starterCategories}>
            {starters.map((starter) => (
              <TabsTab key={starter.id} value={starter.id}>
                {starter.icon}
                {starter.label}
              </TabsTab>
            ))}
          </TabsList>
          {starters.map((starter) => (
            <TabsPanel className="w-full" key={starter.id} value={starter.id}>
              <ul className="flex flex-col divide-y">
                {starter.prompts.map((prompt) => (
                  <li key={prompt}>
                    <Button
                      className="h-auto w-full justify-start whitespace-normal py-2 text-start"
                      disabled={disabled}
                      onClick={() => onPrompt(prompt)}
                      size="sm"
                      variant="ghost"
                    >
                      {prompt}
                    </Button>
                  </li>
                ))}
              </ul>
            </TabsPanel>
          ))}
        </Tabs>
      ) : null}
    </div>
  )
}
