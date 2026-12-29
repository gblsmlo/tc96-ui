'use client'

import { Input } from '@tc96/primitives/input'
import { cn } from '@tc96/utils'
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
      align="end"
      autoComplete="off"
      className={cn('tabular-nums', className)}
      onBlur={commit}
      onChange={(event) => setDraft(event.target.value)}
      onKeyDown={(event) => {
        const field = event.currentTarget
        if (event.key === 'Escape') setDraft(null)
        onKeyDown?.(event)
        const left = field !== field.ownerDocument.activeElement
        if (event.key === 'Enter' && !left) commit()
      }}
      placeholder="–"
      size="sm"
      variant="ghost"
      value={draft ?? (minutes ? formatDuration(minutes) : '')}
      {...props}
    />
  )
}
