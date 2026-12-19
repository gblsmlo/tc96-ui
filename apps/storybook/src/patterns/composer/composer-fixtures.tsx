import {
  ArrowUpIcon,
  AtIcon,
  PaperclipIcon,
  UserIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerItem,
  type ComposerItemValue,
  type ComposerLayout,
  ComposerList,
  ComposerPopup,
  type ComposerProps,
  type ComposerQuery,
  ComposerStatus,
  ComposerSubmit,
  ComposerToken,
  type ComposerTokenPart,
  type ComposerTokenVariant,
  type ComposerTrigger,
  type ComposerValue,
  useComposerContext,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'

export const people: ComposerTrigger = {
  character: '@',
  items: [
    { id: 'sam', kind: 'person', label: 'Sam Rivera' },
    { id: 'jordan', kind: 'person', label: 'Jordan Lee' },
    { id: 'design', kind: 'team', label: 'Design team' },
  ],
}

export const actions: ComposerTrigger = {
  character: '/',
  items: [
    { id: 'summarize', label: 'Summarize', type: 'action' },
    { id: 'translate', label: 'Translate', type: 'action' },
  ],
}

export const loadingPeople: ComposerTrigger = {
  character: '@',
  filter: null,
  items: [],
  status: 'loading',
}

export const sampleTriggers: readonly ComposerTrigger[] = [people, actions]

export const textDraft = (text: string): ComposerValue => [
  { text, type: 'text' },
]

export const mentionDraft: ComposerValue = [
  { text: 'Ping ', type: 'text' },
  {
    id: 'sam',
    kind: 'person',
    label: 'Sam Rivera',
    trigger: '@',
    type: 'mention',
  },
]

export const longDraft = Array.from(
  { length: 12 },
  (_, index) => `Line ${index + 1} of a draft that outgrows the input.`,
).join('\n')

export type ComposerInputName = 'contenteditable' | 'textarea'

export interface ComposerStoryArgs {
  allowEmpty?: boolean
  defaultText: string
  defaultValue?: ComposerValue
  disabled: boolean
  input: ComposerInputName
  layout: ComposerLayout
  leading: boolean
  onAction?: (item: ComposerItemValue, query: ComposerQuery) => void
  onSubmit?: (value: ComposerValue) => void
  placeholder: string
  readOnly: boolean
  submitDisabled: boolean
  submitOnEnter?: ComposerProps['submitOnEnter']
  suggestions: boolean
  tokenVariant: ComposerTokenVariant
  triggers?: readonly ComposerTrigger[]
}

export const composerArgs: ComposerStoryArgs = {
  defaultText: '',
  disabled: false,
  input: 'contenteditable',
  layout: 'stacked',
  leading: false,
  placeholder: 'Write a message…',
  readOnly: false,
  submitDisabled: false,
  suggestions: false,
  tokenVariant: 'default',
}

export const ComposerCanvas: Decorator = (Story) => (
  <div className="w-96 max-w-full">
    <Story />
  </div>
)

export const SuggestionsCanvas: Decorator = (Story) => (
  <div className="pt-48">
    <Story />
  </div>
)

export const SendButton = () => (
  <ComposerSubmit
    render={
      <Button aria-label="Send message" size="icon">
        <ArrowUpIcon aria-hidden="true" />
      </Button>
    }
  />
)

export const AttachButton = () => (
  <Button aria-label="Attach file" size="icon-sm" variant="ghost">
    <PaperclipIcon aria-hidden="true" />
  </Button>
)

export const MentionButton = () => {
  const { insertTrigger } = useComposerContext()
  return (
    <Button
      aria-label="Mention someone"
      onClick={() => insertTrigger('@')}
      size="icon-sm"
      variant="ghost"
    >
      <AtIcon aria-hidden="true" />
    </Button>
  )
}

export const ResetButton = () => {
  const { isEmpty, reset } = useComposerContext()
  return (
    <Button disabled={isEmpty} onClick={reset} size="sm" variant="ghost">
      Reset
    </Button>
  )
}

const SuggestionStatus = () => {
  const { status } = useComposerContext()
  if (status !== 'loading') return null
  return <ComposerStatus>Searching people…</ComposerStatus>
}

export const SuggestionsPopup = () => (
  <ComposerPopup>
    <SuggestionStatus />
    <ComposerList>
      {(item) => (
        <ComposerItem key={item.id} value={item}>
          {item.label}
        </ComposerItem>
      )}
    </ComposerList>
  </ComposerPopup>
)

export const renderChipToken = (token: ComposerTokenPart) => (
  <ComposerToken
    icon={
      token.kind === 'team' ? (
        <UsersThreeIcon aria-hidden="true" />
      ) : (
        <UserIcon aria-hidden="true" />
      )
    }
    token={token}
    variant="chip"
  />
)

export const ComposedComposer = ({
  allowEmpty,
  defaultText,
  defaultValue,
  disabled,
  input,
  layout,
  leading,
  onAction,
  onSubmit,
  placeholder,
  readOnly,
  submitDisabled,
  submitOnEnter,
  suggestions,
  tokenVariant,
  triggers = sampleTriggers,
}: Readonly<ComposerStoryArgs>) => (
  <Composer
    allowEmpty={allowEmpty}
    defaultValue={
      defaultValue ?? (defaultText ? textDraft(defaultText) : undefined)
    }
    disabled={disabled}
    key={`${input}:${defaultText}:${defaultValue ? 'value' : ''}`}
    layout={layout}
    onAction={onAction}
    onSubmit={onSubmit}
    readOnly={readOnly}
    submitDisabled={submitDisabled}
    submitOnEnter={submitOnEnter}
    triggers={suggestions ? triggers : undefined}
  >
    {input === 'textarea' ? (
      <ComposerInput
        render={<textarea aria-label="Message" placeholder={placeholder} />}
      />
    ) : (
      <ComposerInput
        aria-label="Message"
        placeholder={placeholder}
        renderToken={tokenVariant === 'chip' ? renderChipToken : undefined}
      />
    )}
    {suggestions ? <SuggestionsPopup /> : null}
    <ComposerActions>
      {leading || suggestions ? (
        <ComposerActionGroup>
          {leading ? <AttachButton /> : null}
          {suggestions ? <MentionButton /> : null}
        </ComposerActionGroup>
      ) : null}
      <ComposerActionGroup align="end">
        <SendButton />
      </ComposerActionGroup>
    </ComposerActions>
  </Composer>
)

export const CustomControlComposer = () => (
  <Composer>
    <ComposerInput aria-label="Message" placeholder="Write a message…" />
    <ComposerActions>
      <ComposerActionGroup>
        <ResetButton />
      </ComposerActionGroup>
      <ComposerActionGroup align="end">
        <SendButton />
      </ComposerActionGroup>
    </ComposerActions>
  </Composer>
)

export const ControlledComposer = () => {
  const [value, setValue] = useState<ComposerValue>([])
  return (
    <div className="flex flex-col gap-2">
      <Composer
        onSubmit={() => setValue([])}
        onValueChange={setValue}
        value={value}
      >
        <ComposerInput aria-label="Message" placeholder="Write a message…" />
        <ComposerActions>
          <ComposerActionGroup>
            <AttachButton />
          </ComposerActionGroup>
          <ComposerActionGroup align="end">
            <SendButton />
          </ComposerActionGroup>
        </ComposerActions>
      </Composer>
      <output className="text-muted-foreground text-xs">
        {value.reduce(
          (count, part) =>
            count +
            (part.type === 'text' ? part.text.length : part.label.length),
          0,
        )}{' '}
        characters
      </output>
    </div>
  )
}
