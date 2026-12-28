import type { SettingsSectionTitleContractProps } from '@tc96/core/contracts/setting-surface'
import { cn } from '@tc96/utils'
import type * as React from 'react'
import { View, type ViewProps } from 'react-native'
import { Card } from '../../components/card'
import { Text, type TextProps } from '../../components/text'
import { Divided } from '../../internal/divided'

export interface SettingsSectionProps extends ViewProps {
  className?: string
  /** A `SettingsSectionHeader`, above the card. */
  header?: React.ReactNode
}

/** A card of settings. Its direct children, such as `SettingsRow`s, have a line between them. */
export function SettingsSection({
  children,
  className,
  header,
  ...props
}: SettingsSectionProps): React.ReactElement {
  return (
    <View className={cn('gap-3', className)} {...props}>
      {header}
      <Card className="px-4 py-1">
        <Divided>{children}</Divided>
      </Card>
    </View>
  )
}

export interface SettingsSectionHeaderProps extends ViewProps {
  /** A button at the end, outside the card. */
  actions?: React.ReactNode
  className?: string
}

/** Holds the `SettingsSectionTitle` and an optional `SettingsSectionDescription`. */
export function SettingsSectionHeader({
  actions,
  children,
  className,
  ...props
}: SettingsSectionHeaderProps): React.ReactElement {
  return (
    <View
      className={cn('flex-row items-end justify-between gap-3', className)}
      {...props}
    >
      <View className="shrink gap-1">{children}</View>
      {actions ? <View className="shrink-0">{actions}</View> : null}
    </View>
  )
}

export interface SettingsSectionTitleProps
  extends SettingsSectionTitleContractProps, TextProps {}

/** The heading of a section. `level={3}` is smaller and muted, for a group under another title. */
export function SettingsSectionTitle({
  level = 2,
  ...props
}: SettingsSectionTitleProps): React.ReactElement {
  return (
    <Text
      foreground={level === 3 ? 'muted' : 'base'}
      role="heading"
      size={level === 3 ? 'sm' : 'base'}
      weight="medium"
      {...props}
    />
  )
}

/** The muted text under the title of a section. */
export function SettingsSectionDescription(
  props: TextProps,
): React.ReactElement {
  return <Text foreground="muted" size="sm" {...props} />
}

export interface SettingsRowProps extends ViewProps {
  className?: string
  description?: string
  /** An icon before the title. */
  leading?: React.ReactNode
  title: string
  /** The control or the value, at the end of the row. A control needs its own name. */
  trailing?: React.ReactNode
}

/** One setting: its title, a description and the control that changes it. */
export function SettingsRow({
  className,
  description,
  leading,
  title,
  trailing,
  ...props
}: SettingsRowProps): React.ReactElement {
  return (
    <View
      className={cn('min-h-11 flex-row items-center gap-3 py-3', className)}
      {...props}
    >
      {leading}
      <View accessible className="flex-1">
        <Text size="sm" weight="semibold">
          {title}
        </Text>
        {description ? (
          <Text foreground="muted" size="sm">
            {description}
          </Text>
        ) : null}
      </View>
      {trailing ? (
        <View className="max-w-1/2 shrink-0 flex-row items-center gap-2">
          {trailing}
        </View>
      ) : null}
    </View>
  )
}
