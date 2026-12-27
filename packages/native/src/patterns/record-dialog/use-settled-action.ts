import * as React from 'react'

/** Runs one save at a time. A save that ends after the dialog closed changes nothing. */
export function useSettledAction(open: boolean, onAccepted: () => void) {
  const [pending, setPending] = React.useState(false)
  const running = React.useRef(false)
  const generation = React.useRef(0)
  const accepted = React.useRef(onAccepted)

  React.useEffect(() => {
    accepted.current = onAccepted
  })

  React.useEffect(() => {
    if (!open) return
    return () => {
      generation.current += 1
      running.current = false
      setPending(false)
    }
  }, [open])

  const run = async (action: () => boolean | Promise<boolean>) => {
    if (running.current) return
    const started = generation.current
    running.current = true
    setPending(true)
    let settled: boolean
    try {
      settled = await action()
    } catch {
      settled = false
    }
    if (started !== generation.current) return
    running.current = false
    setPending(false)
    if (settled) accepted.current()
  }

  return { pending, run }
}
