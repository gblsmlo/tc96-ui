import {
  ArrowBendUpLeftIcon,
  CaretUpDownIcon,
  LockSimpleIcon,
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
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { type ReactElement, useState } from 'react'
import type {
  CustomerConversation1Labels,
  CustomerConversation1Mode,
} from './types'

const modes = [
  'reply',
  'note',
] as const satisfies readonly CustomerConversation1Mode[]

const modeIcons = {
  note: LockSimpleIcon,
  reply: ArrowBendUpLeftIcon,
} as const satisfies Record<CustomerConversation1Mode, unknown>

/** Writes a reply to the customer or a note for the team. Each mode keeps its own draft, so a note never turns into a reply. */
export function ConversationComposer({
  disabled,
  labels,
  onSend,
}: Readonly<{
  disabled: boolean
  labels: CustomerConversation1Labels
  onSend: (text: string, mode: CustomerConversation1Mode) => void
}>): ReactElement {
  const [mode, setMode] = useState<CustomerConversation1Mode>('reply')
  const [drafts, setDrafts] = useState<
    Readonly<Record<CustomerConversation1Mode, ComposerValue>>
  >({ note: [], reply: [] })
  const setDraft = (draft: ComposerValue) =>
    setDrafts((current) => ({ ...current, [mode]: draft }))

  const ModeIcon = modeIcons[mode]

  return (
    <Composer
      onSubmit={(value: ComposerValue) => {
        const text = getComposerText(value).trim()
        if (!text || disabled) return
        setDraft([])
        onSend(text, mode)
      }}
      onValueChange={setDraft}
      submitDisabled={disabled}
      submitOnEnter="desktop"
      value={drafts[mode]}
    >
      <ComposerInput
        aria-label={labels.modes[mode]}
        placeholder={
          mode === 'note' ? labels.notePlaceholder : labels.replyPlaceholder
        }
        render={<textarea />}
      />
      <ComposerActions>
        <ComposerActionGroup align="start">
          <Menu>
            <MenuTrigger render={<Button size="sm" variant="ghost" />}>
              <ModeIcon aria-hidden="true" />
              <span className="sr-only">{labels.mode}</span>
              {labels.modes[mode]}
              <CaretUpDownIcon aria-hidden="true" />
            </MenuTrigger>
            <MenuPopup align="start" side="top">
              <MenuRadioGroup
                aria-label={labels.mode}
                onValueChange={(next) =>
                  setMode(next as CustomerConversation1Mode)
                }
                value={mode}
              >
                {modes.map((id) => {
                  const Icon = modeIcons[id]
                  return (
                    <MenuRadioItem closeOnClick key={id} value={id}>
                      <Icon aria-hidden="true" />
                      {labels.modes[id]}
                    </MenuRadioItem>
                  )
                })}
              </MenuRadioGroup>
            </MenuPopup>
          </Menu>
        </ComposerActionGroup>
        <ComposerActionGroup align="end">
          <ComposerSubmit
            render={
              <Button size="sm">
                {mode === 'note' ? labels.noteSend : labels.replySend}
              </Button>
            }
          />
        </ComposerActionGroup>
      </ComposerActions>
    </Composer>
  )
}
