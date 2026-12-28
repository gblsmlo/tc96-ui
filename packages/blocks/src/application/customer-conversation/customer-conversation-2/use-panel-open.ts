import { type RefObject, useLayoutEffect, useRef, useState } from 'react'

export interface PanelOpen {
  /** For the one control that is mounted: the one that collapses the panel or the one that expands it. */
  controlRef: RefObject<HTMLButtonElement | null>
  onToggle: () => void
  open: boolean
}

/** Whether a panel is expanded, kept here without a value. After a toggle the focus goes to the control that undoes it. */
export function usePanelOpen({
  defaultOpen,
  onOpenChange,
  open: openProp,
}: {
  defaultOpen: boolean
  onOpenChange?: (open: boolean) => void
  open?: boolean
}): PanelOpen {
  const [localOpen, setLocalOpen] = useState(defaultOpen)
  const open = openProp ?? localOpen
  const controlRef = useRef<HTMLButtonElement>(null)
  const toggled = useRef(false)

  useLayoutEffect(() => {
    if (!toggled.current) return
    toggled.current = false
    controlRef.current?.focus()
  }, [open])

  return {
    controlRef,
    onToggle: () => {
      toggled.current = true
      setLocalOpen(!open)
      onOpenChange?.(!open)
    },
    open,
  }
}
