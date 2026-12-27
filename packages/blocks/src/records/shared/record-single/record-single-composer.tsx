'use client'

import { ArrowUpIcon, AtIcon } from '@phosphor-icons/react'
import type { ActivityPerson } from '@tc96/patterns/activity/core'
import {
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerItem,
  type ComposerLayout,
  ComposerList,
  ComposerPopup,
  ComposerSubmit,
  type ComposerValue,
  getComposerText,
  useComposerContext,
} from '@tc96/patterns/composer/composer'
import { Button } from '@tc96/primitives/button'
import { Text } from '@tc96/primitives/text'
import { type Ref, useState } from 'react'
import type { RecordSingleLabels } from './types'

interface RecordSingleComposerProps {
  inputRef?: Ref<HTMLDivElement>
  label: string
  labels: RecordSingleLabels
  layout?: ComposerLayout
  onSend: (body: string) => Promise<unknown> | void
  /** Who can be mentioned; empty, the field has no mention button. */
  people: readonly ActivityPerson[]
  placeholder: string
}

/** The field of a comment or of an answer. It empties at once, and gets the text back when the app rejects it. */
export function RecordSingleComposer({
  inputRef,
  label,
  labels,
  layout,
  onSend,
  people,
  placeholder,
}: Readonly<RecordSingleComposerProps>) {
  const [draft, setDraft] = useState<ComposerValue>([])
  const [failed, setFailed] = useState(false)

  const submit = async (value: ComposerValue) => {
    const body = getComposerText(value).trim()
    if (!body) return
    setDraft([])
    setFailed(false)
    try {
      await onSend(body)
    } catch {
      setDraft((current) => (current.length === 0 ? value : current))
      setFailed(true)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <Composer
        layout={layout}
        onSubmit={(value) => void submit(value)}
        onValueChange={setDraft}
        triggers={[
          {
            character: '@',
            items: people.map(({ id, label: name }) => ({
              id,
              kind: 'person',
              label: name,
            })),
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
            {people.length > 0 ? (
              <MentionButton label={labels.mention} />
            ) : null}
          </ComposerActionGroup>
          <ComposerActionGroup align="end">
            <ComposerSubmit
              render={
                <Button aria-label={labels.commentSubmit} size="icon-sm">
                  <ArrowUpIcon aria-hidden="true" />
                </Button>
              }
            />
          </ComposerActionGroup>
        </ComposerActions>
      </Composer>
      {failed ? (
        <Text foreground="destructive" render={<p role="alert" />} size="sm">
          {labels.commentError}
        </Text>
      ) : null}
    </div>
  )
}

function MentionButton({ label }: Readonly<{ label: string }>) {
  const { insertTrigger } = useComposerContext()
  return (
    <Button
      aria-label={label}
      onClick={() => insertTrigger('@')}
      size="icon-sm"
      variant="ghost"
    >
      <AtIcon aria-hidden="true" />
    </Button>
  )
}
