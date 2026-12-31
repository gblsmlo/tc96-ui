import { usePatternTexts } from '@tc96/patterns/locale/use-pattern-texts'
import { defaultWidgetTexts } from '@tc96/patterns/widgets/lib/texts'
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
  type AvatarSize,
} from '@tc96/primitives/avatar'
import { resolveInitials } from '@tc96/core/helpers/initials'
import type { ReactElement } from 'react'
import type { WidgetPerson } from './types'

/** Overlapping avatars of the people, with a `+N` named after the ones past `max`. */
export function PeopleAvatars({
  'aria-label': ariaLabel,
  className,
  max = 3,
  people,
  size,
}: Readonly<{
  /** Accessible name of the group. */
  'aria-label'?: string
  /** Extra classes merged into the group. */
  className?: string
  /** How many avatars show before the rest becomes a `+N`. */
  max?: number
  /** People in display order. */
  people: readonly WidgetPerson[]
  /** Size of every avatar and of the `+N`. */
  size?: AvatarSize
}>): ReactElement {
  const texts = usePatternTexts('widgets', defaultWidgetTexts)
  const shown = people.slice(0, max)
  const hidden = people.slice(max)

  return (
    <AvatarGroup
      aria-label={ariaLabel ?? texts.people}
      className={className}
      role="group"
      size={size}
    >
      {shown.map((person) => (
        <Avatar
          aria-label={person.label}
          key={person.id}
          role="img"
          title={person.label}
        >
          {person.imageUrl ? (
            <AvatarImage alt="" src={person.imageUrl} />
          ) : null}
          <AvatarFallback>{resolveInitials(person)}</AvatarFallback>
        </Avatar>
      ))}
      {hidden.length ? (
        <AvatarGroupCount
          aria-label={hidden.map((person) => person.label).join(', ')}
          role="img"
        >
          +{hidden.length}
        </AvatarGroupCount>
      ) : null}
    </AvatarGroup>
  )
}
