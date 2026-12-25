import type { IconModule } from '@thesvg/icons'
import type { ReactNode } from 'react'

export function brand(icon: IconModule, mono = false): ReactNode {
  return (
    <img
      alt=""
      className={mono ? 'size-4 invert dark:invert-0' : 'size-4'}
      draggable={false}
      src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(icon.svg)}`}
    />
  )
}
