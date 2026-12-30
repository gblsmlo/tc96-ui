import type { ReactElement, ReactNode } from 'react'

export function withLeading(leading: ReactNode, heading: ReactElement) {
  return leading ? (
    <span className="flex min-w-0 items-center gap-2">
      {leading}
      {heading}
    </span>
  ) : (
    heading
  )
}
