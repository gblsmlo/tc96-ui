import { onTestFinished } from 'vitest'

/** A resolver that answers with the real handler only after `release`. */
export function holdResponse() {
  let release = () => {}
  const released = new Promise<undefined>((resolve) => {
    release = () => resolve(undefined)
  })
  onTestFinished(release)
  return { release, resolver: () => released }
}
