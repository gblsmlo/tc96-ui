import { cn } from '@tc96/utils'

/** Props of `SettingsSwatch`. */
export interface SettingsSwatchProps {
  /** Classes that paint the dot, merged into its size and radius. */
  className: string
}

/**
 * Small round color dot of the settings blocks, hidden from assistive
 * technology.
 */
export function SettingsSwatch({ className }: Readonly<SettingsSwatchProps>) {
  return (
    <span aria-hidden="true" className={cn('size-3 rounded-full', className)} />
  )
}
