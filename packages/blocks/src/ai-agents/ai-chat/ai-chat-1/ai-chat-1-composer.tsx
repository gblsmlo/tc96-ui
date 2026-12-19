import {
  ArrowUpIcon,
  BrainIcon,
  CaretUpDownIcon,
  GlobeIcon,
  MicrophoneIcon,
  PlusIcon,
  StopIcon,
  XIcon,
} from '@phosphor-icons/react'
import {
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerSubmit,
  type ComposerValue,
  getComposerText,
} from '@tc96/patterns/composer/composer'
import { Button } from '@tc96/primitives/button'
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { Toggle } from '@tc96/primitives/toggle'
import { type ReactElement, useState } from 'react'
import { AiChat1ChipLabel } from './ai-chat-1-message'
import type {
  AiChat1AttachAction,
  AiChat1Chip,
  AiChat1Labels,
  AiChat1Model,
} from './types'

export interface AiChat1ComposerProps {
  /** Entries of the attach menu, grouped by kind. */
  attachActions: readonly AiChat1AttachAction[]
  /** Context items attached to the draft, shown as removable chips. */
  chips: readonly AiChat1Chip[]
  /** Disables the control. */
  disabled: boolean
  /** Whether extended thinking is on. */
  extendedThinking?: boolean | undefined
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: AiChat1Labels
  /** Whether voice input is listening. */
  listening?: boolean | undefined
  /** Id of the selected model. */
  model?: string | undefined
  /** Models the model menu offers. */
  models: readonly AiChat1Model[]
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
export function AiChat1Composer({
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
}: Readonly<AiChat1ComposerProps>): ReactElement {
  const [draft, setDraft] = useState<ComposerValue>([])
  const currentModel = models.find((item) => item.id === model) ?? models[0]

  return (
    <div className="flex flex-col gap-2" data-slot="ai-chat-composer">
      <Composer
        onSubmit={(value: ComposerValue) => {
          const text = getComposerText(value).trim()
          if (!text || responding || disabled) return
          setDraft([])
          onSend(text)
        }}
        onValueChange={setDraft}
        submitDisabled={responding || disabled}
        value={draft}
      >
        {chips.length > 0 ? (
          <ul
            aria-label={labels.chips}
            className="flex flex-wrap gap-1.5 px-2 pt-2"
            data-slot="ai-chat-chips"
          >
            {chips.map((chip) => (
              <li
                className="flex max-w-56 items-center gap-1 rounded-md bg-accent py-0.5 ps-2 pe-0.5 text-accent-foreground text-xs"
                key={chip.id}
              >
                <AiChat1ChipLabel chip={chip} />
                {onChipRemove ? (
                  <Button
                    aria-label={labels.removeChip(chip.label)}
                    onClick={() => onChipRemove(chip.id)}
                    size="icon-sm"
                    variant="ghost"
                  >
                    <XIcon aria-hidden="true" />
                  </Button>
                ) : null}
              </li>
            ))}
          </ul>
        ) : null}
        <ComposerInput
          aria-label={labels.prompt}
          placeholder={labels.promptPlaceholder}
          render={<textarea />}
        />
        <ComposerActions>
          <ComposerActionGroup>
            {attachActions.length > 0 && onAttach ? (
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
                <MenuPopup align="start" side="top">
                  {attachActions.map((action) => (
                    <MenuItem
                      key={action.id}
                      onClick={() => onAttach(action.id)}
                    >
                      {action.icon}
                      {action.label}
                    </MenuItem>
                  ))}
                </MenuPopup>
              </Menu>
            ) : null}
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
          </ComposerActionGroup>
          <ComposerActionGroup align="end">
            {currentModel && onModelChange ? (
              <Menu>
                <MenuTrigger
                  data-slot="ai-chat-model"
                  render={<Button size="sm" variant="ghost" />}
                >
                  <span className="sr-only">{labels.model}</span>
                  {currentModel.label}
                  <CaretUpDownIcon aria-hidden="true" />
                </MenuTrigger>
                <MenuPopup align="end" className="min-w-56" side="top">
                  <MenuRadioGroup
                    aria-label={labels.model}
                    onValueChange={(next) => onModelChange(String(next))}
                    value={currentModel.id}
                  >
                    {models.map((item) => (
                      <MenuRadioItem closeOnClick key={item.id} value={item.id}>
                        <span className="flex flex-col">
                          {item.label}
                          {item.description ? (
                            <span className="text-muted-foreground text-xs">
                              {item.description}
                            </span>
                          ) : null}
                        </span>
                      </MenuRadioItem>
                    ))}
                  </MenuRadioGroup>
                </MenuPopup>
              </Menu>
            ) : null}
            {onListeningChange ? (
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
            ) : null}
            {responding && onStop ? (
              <Button
                aria-label={labels.stop}
                onClick={onStop}
                size="icon-sm"
                variant="outline"
              >
                <StopIcon aria-hidden="true" />
              </Button>
            ) : (
              <ComposerSubmit
                render={
                  <Button aria-label={labels.send} size="icon-sm">
                    <ArrowUpIcon aria-hidden="true" />
                  </Button>
                }
              />
            )}
          </ComposerActionGroup>
        </ComposerActions>
      </Composer>
      <p className="text-center text-muted-foreground text-xs">
        {labels.disclaimer}
      </p>
    </div>
  )
}
