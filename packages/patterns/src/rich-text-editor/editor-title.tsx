'use client'

import { flattenTitle, formatTitleCounter } from '@tc96/core/helpers/rich-text'
import { cn } from '@tc96/utils'
import type { ChangeEvent, KeyboardEvent, ReactElement, Ref } from 'react'
import { useEffect, useId, useImperativeHandle, useRef, useState } from 'react'
import { usePatternTexts } from '../locale/use-pattern-texts'
import { defaultRichTextEditorTexts } from './texts'

/** Imperative handle exposed through the `ref` of `EditorTitle`. */
export interface EditorTitleHandle {
  /** Moves focus to the title with the caret after the last character. */
  focusEnd: () => void
}

/** Props of `EditorTitle`. */
export interface EditorTitleProps {
  /** Focuses the title with the caret at the end on mount. Defaults to `false`. */
  autoFocus?: boolean
  /** Class names for the root element. */
  className?: string
  /** Shows the character counter once the title has at least this many characters; needs `max`. */
  counterFrom?: number
  /** Initial title, with line breaks flattened; read once. Defaults to an empty string. */
  defaultValue?: string
  /** Placeholder and screen reader text shown while the title is empty. */
  emptyLabel: string
  /** Accessible name of the title field. Defaults to "Title". */
  label?: string
  /** Maximum number of characters the title accepts. */
  max?: number
  /** Called, with no arguments, on ArrowDown while the caret is at the end of the title. */
  onArrowDownAtEnd?: () => void
  /** Called with the new title, without line breaks, after each change. */
  onChange?: (value: string) => void
  /** Called, with no arguments, when Enter is pressed; no line break is inserted. */
  onEnter?: () => void
  /** Ref to the handle with `focusEnd`. */
  ref?: Ref<EditorTitleHandle>
}

/** Page title as an `h1` around a borderless textarea that never keeps a line break. */
export function EditorTitle({
  autoFocus = false,
  className,
  counterFrom,
  defaultValue = '',
  emptyLabel,
  label: labelProp,
  max,
  onArrowDownAtEnd,
  onChange,
  onEnter,
  ref,
}: Readonly<EditorTitleProps>): ReactElement {
  const texts = usePatternTexts('richTextEditor', defaultRichTextEditorTexts)
  const label = labelProp ?? texts.title
  const counterId = useId()
  const fieldRef = useRef<HTMLTextAreaElement>(null)
  const [value, setValue] = useState(() => flattenTitle(defaultValue))
  const showCounter =
    max !== undefined &&
    counterFrom !== undefined &&
    value.length >= counterFrom

  useImperativeHandle(ref, () => ({
    focusEnd: () => {
      const field = fieldRef.current
      if (!field) return
      field.focus()
      field.setSelectionRange(field.value.length, field.value.length)
    },
  }))

  useEffect(() => {
    const field = fieldRef.current
    if (!autoFocus || !field) return
    field.focus()
    field.setSelectionRange(field.value.length, field.value.length)
  }, [autoFocus])

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const raw = event.target.value
    const next = flattenTitle(raw)
    if (next !== raw) {
      const caret = flattenTitle(
        raw.slice(0, event.target.selectionStart),
      ).length
      event.target.value = next
      event.target.setSelectionRange(caret, caret)
    }
    setValue(next)
    onChange?.(next)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.nativeEvent.isComposing) return
    if (event.key === 'Enter') {
      event.preventDefault()
      onEnter?.()
      return
    }
    if (event.key === 'ArrowDown') {
      const {
        selectionStart,
        selectionEnd,
        value: current,
      } = event.currentTarget
      if (
        selectionStart === current.length &&
        selectionEnd === current.length
      ) {
        event.preventDefault()
        onArrowDownAtEnd?.()
      }
    }
  }

  return (
    <div
      className={cn('flex flex-col gap-1', className)}
      data-slot="editor-title"
    >
      <h1
        className="font-semibold text-2xl text-foreground tracking-tight"
        data-slot="editor-title-heading"
      >
        {value === '' ? <span className="sr-only">{emptyLabel}</span> : null}
        <textarea
          aria-describedby={showCounter ? counterId : undefined}
          aria-label={label}
          className="field-sizing-content block w-full resize-none bg-transparent outline-none placeholder:text-muted-foreground"
          data-slot="editor-title-field"
          maxLength={max}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={emptyLabel}
          ref={fieldRef}
          rows={1}
          value={value}
        />
      </h1>
      {showCounter && max !== undefined ? (
        <span
          className="self-end text-muted-foreground text-xs tabular-nums"
          data-slot="editor-title-counter"
          id={counterId}
        >
          {formatTitleCounter(value.length, max)}
        </span>
      ) : null}
    </div>
  )
}
