import { resolveInitials } from '@tc96/core/helpers/initials'
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  type AvatarSize,
} from '@tc96/primitives/avatar'
import type { ReactElement } from 'react'
import type { WidgetPerson } from './types'

/** Avatar of one person whose name is written beside it, so it is hidden from screen readers. */
export function PersonAvatar({
  person,
  size,
}: Readonly<{ person: WidgetPerson; size?: AvatarSize }>): ReactElement {
  return (
    <Avatar aria-hidden="true" size={size}>
      {person.imageUrl ? <AvatarImage alt="" src={person.imageUrl} /> : null}
      <AvatarFallback>{resolveInitials(person)}</AvatarFallback>
    </Avatar>
  )
}
