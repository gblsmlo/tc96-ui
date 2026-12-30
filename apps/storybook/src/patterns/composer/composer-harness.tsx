import {
  ArrowUpIcon,
  AtIcon,
  PaperclipIcon,
  UserIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react'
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
import { sampleTriggers, textDraft } from './composer-fixtures'

type ComposerInputName = 'contenteditable' | 'textarea'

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

const SendButton = () => (
  <ComposerSubmit
    render={
      <Button aria-label="Send message" size="icon">
        <ArrowUpIcon aria-hidden="true" />
      </Button>
    }
  />
)

const AttachButton = () => (
  <Button aria-label="Attach file" size="icon-sm" variant="ghost">
    <PaperclipIcon aria-hidden="true" />
  </Button>
)

const MentionButton = () => {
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

const ResetButton = () => {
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

const SuggestionsPopup = () => (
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

const renderChipToken = (token: ComposerTokenPart) => (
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

export const ComposerBeforeButton = (args: Readonly<ComposerStoryArgs>) => (
  <div className="flex flex-col items-start gap-3">
    <ComposedComposer {...args} />
    <Button variant="outline">Archive</Button>
  </div>
)
