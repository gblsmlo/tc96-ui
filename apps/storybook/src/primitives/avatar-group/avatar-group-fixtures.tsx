import {
  Avatar,
  AvatarFallback,
  AvatarGroupCount,
  AvatarImage,
} from '@tc96/primitives/avatar'
import { ana, bruno, carla } from '../avatar/avatar-fixtures.tsx'

export const GroupAvatars = ({ count = false }: { count?: boolean }) => (
  <>
    {[ana, bruno, carla].map((person) => (
      <Avatar aria-hidden="true" data-testid="avatar" key={person.name}>
        <AvatarImage alt={person.name} src={person.photo} />
        <AvatarFallback>{person.initials}</AvatarFallback>
      </Avatar>
    ))}
    {count ? (
      <AvatarGroupCount aria-hidden="true" data-testid="avatar">
        +3
      </AvatarGroupCount>
    ) : null}
  </>
)

export const avatarGroupArgs = {
  'aria-label': 'Ana Souza, Bruno Lima and Carla Mendes',
  children: <GroupAvatars />,
  role: 'group',
}
