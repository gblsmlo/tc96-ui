import { useLayoutEffect, useRef } from 'react'

/** Gives the focus back to the element that had it when the panel opened, if the panel closes with the focus inside. */
export function useReturnFocus() {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const panel = ref.current
    const opener = document.activeElement
    return () => {
      if (!panel?.contains(document.activeElement)) return
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus()
    }
  }, [])

  return ref
}
