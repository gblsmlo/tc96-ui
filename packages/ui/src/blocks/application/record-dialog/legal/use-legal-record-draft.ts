import { type RefObject, useCallback, useRef, useState } from 'react'

interface LegalRecordDraft<T extends object> {
  draft: T
  latest: RefObject<T>
  reset: () => void
  update: (patch: Partial<T>) => void
}

export function useLegalRecordDraft<T extends object>(
  initial: T,
): LegalRecordDraft<T> {
  const [draft, setDraft] = useState(initial)
  const latest = useRef(initial)

  const update = useCallback((patch: Partial<T>) => {
    latest.current = { ...latest.current, ...patch }
    setDraft(latest.current)
  }, [])

  const reset = useCallback(() => {
    latest.current = initial
    setDraft(initial)
  }, [initial])

  return { draft, latest, reset, update }
}
