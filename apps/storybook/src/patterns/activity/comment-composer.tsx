import { ArrowUpIcon, AtIcon, PaperclipIcon } from '@phosphor-icons/react'
import {
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerItem,
  ComposerList,
  ComposerPopup,
  ComposerSubmit,
  type ComposerValue,
  getComposerText,
  useComposerContext,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { Text } from '@tc96/primitives/text'
import { type Ref, useState } from 'react'

function MentionButton() {
  const { insertTrigger } = useComposerContext()
  return (
    <Button
      aria-label="Mencionar pessoa"
      onClick={() => insertTrigger('@')}
      size="icon-sm"
      variant="ghost"
    >
      <AtIcon aria-hidden="true" />
    </Button>
  )
}

function AttachButton() {
  return (
    <Button aria-label="Anexar arquivo" size="icon-sm" variant="ghost">
      <PaperclipIcon aria-hidden="true" />
    </Button>
  )
}

export interface CommentComposerProps {
  readonly attach?: boolean
  readonly inputRef?: Ref<HTMLDivElement>
  readonly label?: string
  readonly onSend: (body: string) => Promise<boolean> | boolean
  readonly people: readonly { readonly id: string; readonly label: string }[]
  readonly placeholder: string
}

/** The field of a comment. It empties at once, and gets the text back when the send fails. */
export function CommentComposer({
  attach = false,
  inputRef,
  label = 'Comentário',
  onSend,
  people,
  placeholder,
}: CommentComposerProps) {
  const [draft, setDraft] = useState<ComposerValue>([])
  const [failed, setFailed] = useState(false)

  const submit = async (value: ComposerValue) => {
    setDraft([])
    setFailed(false)
    const sent = await onSend(getComposerText(value).trim())
    if (sent) return
    setDraft((current) => (current.length === 0 ? value : current))
    setFailed(true)
  }

  return (
    <div className="flex flex-col gap-2">
      <Composer
        onSubmit={(value) => void submit(value)}
        onValueChange={setDraft}
        triggers={[
          {
            character: '@',
            items: people.map((person) => ({ ...person, kind: 'person' })),
          },
        ]}
        value={draft}
      >
        <ComposerInput
          aria-label={label}
          placeholder={placeholder}
          ref={inputRef}
        />
        <ComposerPopup>
          <ComposerList>
            {(item) => (
              <ComposerItem key={item.id} value={item}>
                {item.label}
              </ComposerItem>
            )}
          </ComposerList>
        </ComposerPopup>
        <ComposerActions>
          <ComposerActionGroup>
            {attach ? <AttachButton /> : null}
            <MentionButton />
          </ComposerActionGroup>
          <ComposerActionGroup align="end">
            <ComposerSubmit
              render={
                <Button aria-label="Comentar" size="icon">
                  <ArrowUpIcon aria-hidden="true" />
                </Button>
              }
            />
          </ComposerActionGroup>
        </ComposerActions>
      </Composer>
      {failed ? (
        <Text foreground="destructive" render={<p role="alert" />} size="sm">
          Não foi possível enviar. O texto continua aqui: tente novamente.
        </Text>
      ) : null}
    </div>
  )
}
