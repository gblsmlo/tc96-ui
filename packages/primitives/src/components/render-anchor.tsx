import type { ReactElement } from 'react'

export type RenderLink = (href: string) => ReactElement

export const renderAnchor: RenderLink = (href) => (
  // oxlint-disable-next-line jsx-a11y/anchor-has-content -- the render prop merges the link text into this element
  <a href={href} />
)
