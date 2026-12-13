import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import type {
  SettingsSectionDescriptionProps,
  SettingsSectionHeaderProps,
  SettingsSectionTitleProps,
} from '../../core'
import { useSettingsSectionTitleId } from './settings-section-context'

/**
 * The header above the card: title and description on the left, an optional `actions` cell on the right.
 */
export function SettingsSectionHeader({
  actions,
  children,
  className,
}: Readonly<SettingsSectionHeaderProps>): ReactElement {
  return (
    <div
      className={cn('flex items-end justify-between gap-3', className)}
      data-slot="settings-section-header"
    >
      <div className="flex min-w-0 flex-col gap-1">{children}</div>
      {actions ? (
        <div className="shrink-0" data-slot="settings-section-actions">
          {actions}
        </div>
      ) : null}
    </div>
  )
}

/**
 * The `h2` that names the section; it must sit inside the `header` of a `SettingsSection`.
 */
export function SettingsSectionTitle({
  children,
  className,
}: Readonly<SettingsSectionTitleProps>): ReactElement {
  const id = useSettingsSectionTitleId()

  return (
    <Text
      className={className}
      render={
        <h2 data-slot="settings-section-title" id={id}>
          {children}
        </h2>
      }
      size="base"
      weight="medium"
    />
  )
}

/**
 * The muted paragraph under the section title.
 */
export function SettingsSectionDescription({
  children,
  className,
}: Readonly<SettingsSectionDescriptionProps>): ReactElement {
  return (
    <Text
      className={className}
      foreground="muted"
      render={<p data-slot="settings-section-description">{children}</p>}
      size="sm"
    />
  )
}
