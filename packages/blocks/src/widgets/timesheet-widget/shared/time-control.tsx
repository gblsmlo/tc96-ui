'use client'

import { PlayIcon, PlusIcon, StopIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Input } from '@tc96/primitives/input'
import { cn } from '@tc96/utils'
import { type ReactElement, useState } from 'react'
import { parseDuration } from './duration'
import { Elapsed, minutesSince } from './elapsed'
import type { TimesheetTimeLabels } from './types'

export interface TimeControlOptions {
  /** Called with the minutes typed in the field. */
  onLog: (minutes: number) => void
  /** Called to start the timer; without it the field only logs. */
  onStart?: (() => void) | undefined
  /** Called with the whole minutes the timer ran, at least one. */
  onStop: (minutes: number) => void
  /** When the timer started; `null` while it is stopped. */
  startedAt: Date | null
}

export interface TimeControlState {
  canSubmit: boolean
  invalid: boolean
  mode: 'log' | 'start' | 'stop'
  setText: (text: string) => void
  startedAt: Date | null
  submit: () => void
  text: string
}

/** One field and one button: an empty field starts the timer, a typed duration is logged, and a running timer is stopped. */
export function useTimeControl({
  onLog,
  onStart,
  onStop,
  startedAt,
}: TimeControlOptions): TimeControlState {
  const [text, setText] = useState('')
  const minutes = parseDuration(text)
  const mode = startedAt ? 'stop' : text.trim() || !onStart ? 'log' : 'start'

  function submit() {
    if (startedAt) onStop(minutesSince(startedAt))
    else if (mode === 'start') onStart?.()
    else if (minutes) {
      onLog(minutes)
      setText('')
    }
  }

  return {
    canSubmit: mode !== 'log' || Boolean(minutes),
    invalid: mode === 'log' && minutes === null,
    mode,
    setText,
    startedAt,
    submit,
    text,
  }
}

const icons = { log: PlusIcon, start: PlayIcon, stop: StopIcon }

/** The field, or the running time in its place, and the button of `useTimeControl`. Goes inside a `form` that calls `submit`. */
export function TimeControl({
  className,
  control,
  errorId,
  labels,
}: Readonly<{
  /** Classes of the field. */
  className?: string
  control: TimeControlState
  errorId: string
  labels: TimesheetTimeLabels
}>): ReactElement {
  const Icon = icons[control.mode]
  return (
    <>
      {control.startedAt ? (
        <Elapsed
          className="font-medium text-lg"
          label={labels.elapsed}
          startedAt={control.startedAt}
        />
      ) : (
        <Input
          align="end"
          aria-describedby={control.invalid ? errorId : undefined}
          aria-invalid={control.invalid || undefined}
          aria-label={labels.duration}
          autoComplete="off"
          className={cn('tabular-nums', className)}
          onChange={(event) => control.setText(event.target.value)}
          placeholder="0:00"
          value={control.text}
        />
      )}
      <Button disabled={!control.canSubmit} type="submit">
        <Icon aria-hidden="true" />
        {labels[control.mode]}
      </Button>
    </>
  )
}

/** The message under the field when the duration cannot be read. */
export function TimeControlError({
  control,
  id,
  labels,
}: Readonly<{
  control: TimeControlState
  id: string
  labels: TimesheetTimeLabels
}>): ReactElement | null {
  return control.invalid ? (
    <p className="text-destructive-foreground text-xs" id={id} role="alert">
      {labels.durationError}
    </p>
  ) : null
}
