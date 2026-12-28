'use client'

import type { ReactNode } from 'react'

export type PropertyTrailingVisibility = 'always' | 'hover'

export interface PropertyTrailingProps {
  children: ReactNode
  visibility: PropertyTrailingVisibility
}

export function PropertyTrailing({
  children,
  visibility,
}: Readonly<PropertyTrailingProps>) {
  if (!children || visibility === 'always') return children

  return (
    <span
      className="flex shrink-0 scale-75 items-center self-stretch opacity-0 transition-[opacity,scale] duration-fast ease-out group-hover/property:scale-100 group-hover/property:opacity-100 group-has-focus-visible/property:scale-100 group-has-focus-visible/property:opacity-100 pointer-coarse:scale-100 pointer-coarse:opacity-100"
      data-slot="property-trailing"
    >
      {children}
    </span>
  )
}
