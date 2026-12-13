import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@tc96/primitives/avatar'
import { getInitials } from '@tc96/core/helpers/initials'
import type { ReactElement } from 'react'
import type { NavbarPerson } from './types'

export interface NavbarAvatarStackProps {
  /** Accessible name of the avatar group. */
  label: string
  /** How many avatars show before the rest collapses into a +N counter. */
  max?: number
  /** People shown as avatars. */
  people: NavbarPerson[]
}

/**
 * Group of overlapping avatars with a +N counter for the people beyond `max`.
 */
export function NavbarAvatarStack({
  label,
  max = 4,
  people,
}: Readonly<NavbarAvatarStackProps>): ReactElement {
  const visible = people.slice(0, max)
  const hidden = people.length - visible.length

  return (
    <AvatarGroup aria-label={label} role="group">
      {visible.map((person) => (
        <Avatar key={person.id} title={person.name}>
          {person.avatarUrl ? (
            <AvatarImage alt={person.name} src={person.avatarUrl} />
          ) : null}
          <AvatarFallback>{getInitials(person.name)}</AvatarFallback>
        </Avatar>
      ))}
      {hidden > 0 ? <AvatarGroupCount>+{hidden}</AvatarGroupCount> : null}
    </AvatarGroup>
  )
}
