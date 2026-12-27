import {
  ArrowUpIcon,
  CaretUpDownIcon,
  PlusIcon,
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
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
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
import { Stack } from '@tc96/primitives/stack'
import {
  type ReactElement,
  type ReactNode,
  type RefObject,
  useRef,
} from 'react'
import { ChatChipLabel } from './chat-chip-label'
import type { ChatComposerLabels, ChatComposerOptions } from './types'

export interface ChatComposerProps extends ChatComposerOptions {
  /** The draft. */
  draft: ComposerValue
  /** Controls beside the model menu, before the send button. */
  endTools?: ReactNode
  /** Ref of the text input. */
  inputRef?: RefObject<HTMLDivElement | null> | undefined
  /** Texts of the composer. */
  labels: ChatComposerLabels
  /** Side the menus open on: `top` for a composer docked at the bottom, `bottom` for one with free space under it. Defaults to `top`. */
  menuSide?: 'bottom' | 'top'
  /** Called with the new draft. */
  onDraftChange: (draft: ComposerValue) => void
  /** Called with the trimmed text; the draft is cleared first. */
  onSend: (text: string) => void
  /** Replaces the send button. */
  submit?: ReactNode
  /** Blocks sending while the user can still type. */
  submitDisabled?: boolean
  /** Controls after the attach menu. */
  tools?: ReactNode
}

/** Composer of the chat blocks: context chips, the draft input, one menu for attachments and connectors, model menu and send button. Every action is a callback. */
export function ChatComposer({
  attachActions = [],
  chips = [],
  connectors = [],
  draft,
  endTools,
  inputRef,
  labels,
  menuSide = 'top',
  model,
  models = [],
  onAttach,
  onChipRemove,
  onConnectorChange,
  onDraftChange,
  onModelChange,
  onSend,
  submit,
  submitDisabled = false,
  tools,
}: Readonly<ChatComposerProps>): ReactElement {
  const ownInputRef = useRef<HTMLDivElement>(null)
  const input = inputRef ?? ownInputRef
  const currentModel = models.find((item) => item.id === model) ?? models[0]
  const showAttach = attachActions.length > 0 && onAttach !== undefined
  const showConnectors =
    connectors.length > 0 && onConnectorChange !== undefined

  return (
    <Composer
      onSubmit={(value: ComposerValue) => {
        const text = getComposerText(value).trim()
        if (!text || submitDisabled) return
        onDraftChange([])
        onSend(text)
      }}
      onValueChange={onDraftChange}
      submitDisabled={submitDisabled}
      submitOnEnter="desktop"
      value={draft}
    >
      {chips.length > 0 ? (
        <Stack
          aria-label={labels.chips}
          className="px-2 pt-2"
          data-slot="ai-chat-chips"
          direction="row"
          gap="1"
          render={<ul />}
          wrap
        >
          {chips.map((chip) => (
            <li className="flex max-w-full" key={chip.id}>
              {onChipRemove ? (
                <Badge
                  aria-label={labels.removeChip(chip.label)}
                  className="max-w-full"
                  onClick={() => {
                    onChipRemove(chip.id)
                    input.current?.focus()
                  }}
                  render={<button type="button" />}
                  size="large"
                  variant="secondary"
                >
                  <ChatChipLabel chip={chip} />
                  <XIcon aria-hidden="true" />
                </Badge>
              ) : (
                <Badge className="max-w-full" size="large" variant="secondary">
                  <ChatChipLabel chip={chip} />
                </Badge>
              )}
            </li>
          ))}
        </Stack>
      ) : null}
      <ComposerInput
        aria-label={labels.prompt}
        placeholder={labels.promptPlaceholder}
        ref={input}
        render={<textarea />}
      />
      <ComposerActions>
        <ComposerActionGroup>
          {showAttach || showConnectors ? (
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
                className={showConnectors ? 'min-w-56' : undefined}
                side={menuSide}
              >
                {showAttach
                  ? attachActions.map((action) => (
                      <MenuItem
                        key={action.id}
                        onClick={() => onAttach?.(action.id)}
                      >
                        {action.icon}
                        {action.label}
                      </MenuItem>
                    ))
                  : null}
                {showAttach && showConnectors ? <MenuSeparator /> : null}
                {showConnectors ? (
                  <MenuGroup>
                    <MenuGroupLabel>{labels.connectors}</MenuGroupLabel>
                    {connectors.map((connector) => (
                      <MenuCheckboxItem
                        checked={connector.enabled}
                        key={connector.id}
                        onCheckedChange={(enabled) =>
                          onConnectorChange?.(connector.id, enabled)
                        }
                        variant="switch"
                      >
                        {connector.icon}
                        {connector.label}
                      </MenuCheckboxItem>
                    ))}
                  </MenuGroup>
                ) : null}
              </MenuPopup>
            </Menu>
          ) : null}
          {tools}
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
              <MenuPopup align="end" className="min-w-56" side={menuSide}>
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
          {endTools}
          {submit ?? (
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
  )
}
