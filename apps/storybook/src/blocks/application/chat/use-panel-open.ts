import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

export function usePanelOpen() {
  const [open, setOpen] = useState(true)
  const controlRef = useRef<HTMLButtonElement>(null)
  return {
    controlRef,
    open,
    toggle: () => {
      flushSync(() => setOpen(!open))
      controlRef.current?.focus()
    },
  }
}
