'use client'

import { ArrowUpIcon, PaperclipIcon } from '@phosphor-icons/react'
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
import { Tooltip, TooltipPopup, TooltipTrigger } from '@tc96/primitives/tooltip'
import { type ReactElement, useState } from 'react'
import { assistantDefaultTexts, assistantDraftText } from '../../core'
import { assistantPlaceholderClassName } from '../../lib/variants'
import { useAssistantLabels } from '../../store/assistant-context'
import type { AssistantComposerProps } from '../../types'
import { usePatternTexts } from '../../../../locale/use-pattern-texts'

/** A controlled composer: `Enter` sends the trimmed draft, `Shift + Enter` breaks the line. */
export function AssistantComposer({
  className,
  labels: labelOverrides,
  onAttach,
  onSend,
  placeholder: placeholderProp,
}: Readonly<AssistantComposerProps>): ReactElement {
  const texts = usePatternTexts('assistant', assistantDefaultTexts)
  const placeholder = placeholderProp ?? texts.placeholder
  const labels = useAssistantLabels(labelOverrides)
  const [draft, setDraft] = useState<ComposerValue>([])

  return (
    <Composer
      className={className}
      data-slot="assistant-composer"
      onSubmit={(value: ComposerValue) => {
        const text = assistantDraftText(getComposerText(value))
        if (text === null) return
        setDraft([])
        onSend(text)
      }}
      onValueChange={setDraft}
      value={draft}
    >
      <ComposerInput
        aria-label={labels.composer}
        className={assistantPlaceholderClassName}
        placeholder={placeholder}
        render={<textarea />}
      />
      <ComposerActions>
        <ComposerActionGroup>
          {onAttach ? (
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    aria-label={labels.attach}
                    onClick={onAttach}
                    size="icon-sm"
                    type="button"
                    variant="ghost"
                  >
                    <PaperclipIcon aria-hidden="true" />
                  </Button>
                }
              />
              <TooltipPopup>{labels.attach}</TooltipPopup>
            </Tooltip>
          ) : null}
        </ComposerActionGroup>
        <ComposerActionGroup align="end">
          <ComposerSubmit
            render={
              <Button aria-label={labels.send} size="icon-sm">
                <ArrowUpIcon aria-hidden="true" />
              </Button>
            }
          />
        </ComposerActionGroup>
      </ComposerActions>
    </Composer>
  )
}
