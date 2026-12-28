import { getInitials } from '@tc96/core/helpers/initials'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import type { ComponentProps, ReactElement } from 'react'
import type { ConversationContact } from './types'

export function ContactAvatar({
  contact,
  size,
}: Readonly<{
  contact: ConversationContact
  size?: ComponentProps<typeof Avatar>['size']
}>): ReactElement {
  return (
    <Avatar aria-hidden="true" size={size}>
      {contact.imageUrl ? <AvatarImage alt="" src={contact.imageUrl} /> : null}
      <AvatarFallback>{getInitials(contact.name)}</AvatarFallback>
    </Avatar>
  )
}
