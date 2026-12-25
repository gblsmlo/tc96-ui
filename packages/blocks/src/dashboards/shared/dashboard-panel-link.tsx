import { ArrowRightIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import type { RenderLink } from '@tc96/primitives/render-anchor'

/** Link rendered in the footer of a dashboard panel. */
export function DashboardPanelLink({
  href,
  label,
  renderLink,
}: Readonly<{
  /** Link target. */
  href?: string
  /** Accessible name of the element. */
  label: string
  /**
   * Builds the link element used for every `href`; defaults to a plain anchor,
   * pass a router link to navigate without a reload.
   */
  renderLink: RenderLink
}>) {
  if (!href) return null

  return (
    <Button render={renderLink(href)} size="sm" variant="ghost">
      {label}
      <ArrowRightIcon aria-hidden="true" />
    </Button>
  )
}
