'use client'

import { Input } from '@tc96/primitives/input'
import { type KeyboardEvent, type ReactElement, useState } from 'react'
import { formatDuration, parseDuration } from './duration'

export interface DurationInputProps {
  'aria-label': string
  className?: string
  'data-cell'?: string
  minutes: number
  /** Called when a new duration is confirmed with Enter or by leaving the field. */
  onCommit: (minutes: number) => void
  onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void
}

/** A duration edited in place. A text that is not a duration goes back to the last one, and so does Escape. */
export function DurationInput({
  className,
  minutes,
  onCommit,
  onKeyDown,
  ...props
}: Readonly<DurationInputProps>): ReactElement {
  const [draft, setDraft] = useState<string | null>(null)

  function commit() {
    if (draft === null) return
    const next = parseDuration(draft)
    setDraft(null)
    if (next !== null && next !== minutes) onCommit(next)
  }

  return (
    <Input
      autoComplete="off"
      className={`border-transparent bg-transparent tabular-nums shadow-none before:hidden hover:bg-accent dark:bg-transparent dark:hover:bg-accent [&_input]:text-end ${className ?? ''}`}
      onBlur={commit}
      onChange={(event) => setDraft(event.target.value)}
      onKeyDown={(event) => {
        if (event.key === 'Enter') commit()
        if (event.key === 'Escape') setDraft(null)
        onKeyDown?.(event)
      }}
      placeholder="–"
      size="sm"
      value={draft ?? (minutes ? formatDuration(minutes) : '')}
      {...props}
    />
  )
}
