import { useCallback, useRef, useState } from 'react'

export interface RecordDialogLeads1Draft<T extends object> {
  draft: T
  /** The values at the time of the call, for a handler that runs before the next render. */
  read: () => T
  reset: () => void
  update: (patch: Partial<T>) => void
}

/** Keeps only what the person changed over `initial`, so an opening with other initial values starts from them. */
export function useRecordDialogLeads1Draft<T extends object>(
  initial: T,
): RecordDialogLeads1Draft<T> {
  const [changes, setChanges] = useState<Partial<T>>({})
  const latest = useRef(changes)

  const replace = useCallback((next: Partial<T>) => {
    latest.current = next
    setChanges(next)
  }, [])
  const update = useCallback(
    (patch: Partial<T>) => replace({ ...latest.current, ...patch }),
    [replace],
  )
  const reset = useCallback(() => replace({}), [replace])

  return {
    draft: { ...initial, ...changes },
    read: () => ({ ...initial, ...latest.current }),
    reset,
    update,
  }
}
