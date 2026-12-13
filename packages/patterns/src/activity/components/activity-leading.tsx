import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { getInitials } from '@tc96/core/helpers/initials'
import { IconFrame } from '@tc96/primitives/icon-frame'
import type { ReactElement } from 'react'
import type { ActivityIconMap } from '../lib/activity-icons'
import { resolveActivityIcon } from '../lib/activity-icons'

export interface ActivityLeadingProps {
  icon?: string
  icons?: ActivityIconMap
  imageUrl?: string
  label: string
  person: boolean
}

export function ActivityLeading({
  icon,
  icons,
  imageUrl,
  label,
  person,
}: Readonly<ActivityLeadingProps>): ReactElement {
  if (person) {
    return (
      <Avatar aria-hidden="true">
        {imageUrl ? <AvatarImage alt="" src={imageUrl} /> : null}
        <AvatarFallback>{getInitials(label)}</AvatarFallback>
      </Avatar>
    )
  }
  const Icon = resolveActivityIcon(icon, icons)
  return (
    <IconFrame shape="circle" size="sm">
      {Icon ? <Icon /> : null}
    </IconFrame>
  )
}
