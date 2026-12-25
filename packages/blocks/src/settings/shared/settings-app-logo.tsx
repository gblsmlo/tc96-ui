import { IconFrame } from '@tc96/primitives/icon-frame'
import type { SettingsAppLogoData } from './types'

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('')

/** Props of `SettingsAppLogo`. */
export interface SettingsAppLogoProps {
  /** Inline SVG logo; the initials of `name` show when omitted. */
  logo?: SettingsAppLogoData
  /** Name of the integration, source of the fallback initials. */
  name: string
}

/**
 * Logo of an integration: the inline SVG when given, the initials of its name
 * otherwise, framed by `IconFrame`.
 */
export function SettingsAppLogo({
  logo,
  name,
}: Readonly<SettingsAppLogoProps>) {
  return (
    <IconFrame shape="rounded" size="lg">
      {logo ? (
        <img
          alt=""
          className="size-6"
          src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(logo.svg)}`}
        />
      ) : (
        initials(name)
      )}
    </IconFrame>
  )
}
