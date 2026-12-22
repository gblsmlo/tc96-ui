import { getInitials } from '@tc96/core/helpers/initials'
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@tc96/primitives/avatar'
import type { ReactElement } from 'react'
import type { NavbarPerson } from '../../core'
import { useNavbarContext } from '../../store/navbar-context'

export interface NavbarPeopleProps {
  /** How many avatars show before the rest becomes a `+N`. Defaults to `3`. */
  max?: number
  /** The people on the page. Without anyone, nothing renders. */
  people: NavbarPerson[]
}

/** The avatars of the people on the page. */
export function NavbarPeople({
  max = 3,
  people,
}: Readonly<NavbarPeopleProps>): ReactElement | null {
  const { labels } = useNavbarContext('NavbarPeople')
  if (!people.length) return null
  const shown = people.slice(0, Math.max(0, max))
  const hidden = people.length - shown.length

  return (
    <AvatarGroup
      aria-label={labels.people}
      className="[--avatar-size:--spacing(7)]"
      role="group"
    >
      {shown.map((person) => (
        <Avatar
          aria-label={person.name}
          key={person.id}
          role="img"
          title={person.name}
        >
          {person.avatarUrl ? (
            <AvatarImage alt="" src={person.avatarUrl} />
          ) : null}
          <AvatarFallback>{getInitials(person.name)}</AvatarFallback>
        </Avatar>
      ))}
      {hidden ? (
        <AvatarGroupCount aria-label={labels.peopleOverflow(hidden)} role="img">
          +{hidden}
        </AvatarGroupCount>
      ) : null}
    </AvatarGroup>
  )
}
