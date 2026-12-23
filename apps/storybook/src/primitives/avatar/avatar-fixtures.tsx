import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { avatarUrl } from '../../test-utils/avatar-url.ts'

export interface Person {
  initials: string
  name: string
  photo: string
}

export const brokenPhoto = 'data:image/png;base64,AAAA'

export const ana: Person = {
  initials: 'AS',
  name: 'Ana Souza',
  photo: avatarUrl('Ana Souza'),
}

export const bruno: Person = {
  initials: 'BL',
  name: 'Bruno Lima',
  photo: avatarUrl('Bruno Lima'),
}

export const carla: Person = {
  initials: 'CM',
  name: 'Carla Mendes',
  photo: avatarUrl('Carla Mendes'),
}

export const avatarSizeRows = [
  { size: 'sm', pixels: 24 },
  { size: 'default', pixels: 32 },
  { size: 'lg', pixels: 40 },
  { size: 'xl', pixels: 48 },
] as const

export const AvatarSizeRow = () => (
  <div className="flex items-center gap-2">
    {avatarSizeRows.map(({ size }) => (
      <Avatar data-testid={size} key={size} size={size}>
        <AvatarFallback>{ana.initials}</AvatarFallback>
      </Avatar>
    ))}
  </div>
)

export const AvatarsAroundTheInitialsFloor = () => (
  <div className="flex items-center gap-2">
    <Avatar size="sm">
      <AvatarFallback>
        <span data-testid="small-initials">{ana.initials}</span>
      </AvatarFallback>
    </Avatar>
    <Avatar className="[--avatar-size:--spacing(4)]">
      <AvatarFallback>
        <span data-testid="tiny-initials">{ana.initials}</span>
      </AvatarFallback>
    </Avatar>
  </div>
)

export const avatarArgs = {
  children: (
    <>
      <AvatarImage alt={ana.name} src={ana.photo} />
      <AvatarFallback>{ana.initials}</AvatarFallback>
    </>
  ),
}

export const initialsOnly = <AvatarFallback>{ana.initials}</AvatarFallback>
