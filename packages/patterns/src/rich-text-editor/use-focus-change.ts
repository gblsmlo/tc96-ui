import { type FocusEvent, useCallback, useEffect, useRef } from 'react'

/** The handlers of an element that say when focus enters it and when it leaves. Its popups are in a portal, whose focus still bubbles here through React, so what comes after a blur decides whether the focus left. */
export function useFocusChange(
  onFocusChange: ((focused: boolean) => void) | undefined,
) {
  const focused = useRef(false)
  const leaving = useRef<ReturnType<typeof setTimeout>>(undefined)
  const callback = useRef(onFocusChange)
  useEffect(() => {
    callback.current = onFocusChange
  }, [onFocusChange])

  const onFocus = useCallback(() => {
    clearTimeout(leaving.current)
    if (focused.current) return
    focused.current = true
    callback.current?.(true)
  }, [])

  const onBlur = useCallback((event: FocusEvent<HTMLElement>) => {
    if (event.currentTarget.contains(event.relatedTarget)) return
    clearTimeout(leaving.current)
    leaving.current = setTimeout(() => {
      focused.current = false
      callback.current?.(false)
    })
  }, [])

  return onFocusChange ? { onBlur, onFocus } : {}
}
