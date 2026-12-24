import { useState } from 'react'
import type { RecordGroupProps } from '../core'

interface RecordGroupOpenOptions extends Pick<
  RecordGroupProps,
  'onOpenChange' | 'open'
> {
  defaultOpen: boolean
  empty: boolean
}

/** Whether the group is open. Uncontrolled, an empty group starts closed and opens once when it gets rows. */
export function useRecordGroupOpen({
  defaultOpen,
  empty,
  onOpenChange,
  open,
}: RecordGroupOpenOptions): readonly [boolean, (open: boolean) => void] {
  const controlled = open !== undefined
  const [internalOpen, setInternalOpen] = useState(defaultOpen && !empty)
  const [wasEmpty, setWasEmpty] = useState(empty)
  if (wasEmpty !== empty) {
    setWasEmpty(empty)
    if (wasEmpty && !controlled) setInternalOpen(true)
  }

  return [
    controlled ? open : internalOpen,
    (next) => {
      if (!controlled) setInternalOpen(next)
      onOpenChange?.(next)
    },
  ]
}
