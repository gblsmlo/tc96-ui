import { useSyncExternalStore } from 'react'

export interface OnDemandPart<TPart> {
  /** Starts the download, once. After one that failed, the next call tries again. */
  readonly request: () => void
  readonly getSnapshot: () => TPart | null
  readonly subscribe: (listener: () => void) => () => void
}

/** A part whose code downloads when something asks for it, so a screen that never uses it never pays for it. Unlike `lazy`, it never suspends: what is on screen stays there until the part arrives. */
export function onDemand<TPart>(
  load: () => Promise<TPart>,
): OnDemandPart<TPart> {
  const listeners = new Set<() => void>()
  let part: TPart | null = null
  let pending = false
  return {
    getSnapshot: () => part,
    request: () => {
      if (part !== null || pending) return
      pending = true
      void load()
        .then((loaded) => {
          part = loaded
          for (const listener of listeners) listener()
        })
        .finally(() => {
          pending = false
        })
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}

const notOnTheServer = () => null

/** The part, or `null` until its code is here. */
export function useOnDemand<TPart>(part: OnDemandPart<TPart>): TPart | null {
  return useSyncExternalStore(part.subscribe, part.getSnapshot, notOnTheServer)
}
