import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import { PlugsIcon } from '@phosphor-icons/react'
import { activityIcons, propertyIcons } from '@tc96/primitives/lib/vocabulary'
import type { ActivityFilterId, ActivityIconName } from './activity-schema'

export type ActivityIconMap = Readonly<Record<ActivityIconName, PhosphorIcon>>

export const defaultActivityFilterIcons: Readonly<
  Record<ActivityFilterId, PhosphorIcon>
> = {
  actor: propertyIcons.person,
  connector: PlugsIcon,
  kind: propertyIcons.type,
}

export function resolveActivityIcon(
  name: ActivityIconName | undefined,
  icons: ActivityIconMap | undefined,
): PhosphorIcon | undefined {
  if (name === undefined) return undefined
  if (icons && Object.hasOwn(icons, name)) return icons[name]
  if (Object.hasOwn(activityIcons, name)) {
    return activityIcons[name as keyof typeof activityIcons]
  }
  if (Object.hasOwn(propertyIcons, name)) {
    return propertyIcons[name as keyof typeof propertyIcons]
  }
  return undefined
}
