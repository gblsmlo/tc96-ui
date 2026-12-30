'use client'

import { ArrowSquareOutIcon } from '@phosphor-icons/react'

/** The address a browser opens for `text`: `https` when it names no scheme, and nothing for a scheme other than `http` and `https`. */
export function externalHref(text: string | null): string | null {
  if (!text) return null
  const address = /^[a-z][a-z\d+.-]*:(?!\d)/i.test(text)
    ? text
    : `https://${text}`
  if (!URL.canParse(address)) return null
  const url = new URL(address)
  return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : null
}

export function PropertyLinkButton({
  href,
  label,
}: Readonly<{ href: string; label: string }>) {
  return (
    <a
      aria-label={label}
      className="grid h-full shrink-0 cursor-pointer place-items-center px-1.5 opacity-80 transition-opacity duration-fast ease-out hover:opacity-100"
      data-slot="property-link"
      href={href}
      rel="noreferrer"
      target="_blank"
    >
      <ArrowSquareOutIcon aria-hidden="true" className="size-4" />
    </a>
  )
}
