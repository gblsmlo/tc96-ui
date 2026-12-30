'use client'

import { useSyncExternalStore } from 'react'

const neverChanges = () => () => undefined
const onThisDevice = () =>
  /Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘' : 'Ctrl'
const onTheServer = () => 'Ctrl'

/** The key a shortcut hint shows for "Command or Control": `⌘` on an Apple device, `Ctrl` on the others and on the server. */
export function useModifierKey(): string {
  return useSyncExternalStore(neverChanges, onThisDevice, onTheServer)
}
