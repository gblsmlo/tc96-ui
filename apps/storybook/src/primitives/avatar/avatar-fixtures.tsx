import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'

export interface Person {
  initials: string
  name: string
  photo: string
}

const portrait = (background: string, skin: string, shirt: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="${background}"/><circle cx="48" cy="40" r="18" fill="${skin}"/><path d="M12 96c4-22 18-34 36-34s32 12 36 34z" fill="${shirt}"/></svg>`,
  )}`

export const brokenPhoto = 'data:image/png;base64,AAAA'

export const ana: Person = {
  initials: 'AS',
  name: 'Ana Souza',
  photo: portrait('#bfdbfe', '#d6a77a', '#1e3a8a'),
}

export const bruno: Person = {
  initials: 'BL',
  name: 'Bruno Lima',
  photo: portrait('#fde68a', '#8d5524', '#7c2d12'),
}

export const carla: Person = {
  initials: 'CM',
  name: 'Carla Mendes',
  photo: portrait('#bbf7d0', '#f1c27d', '#14532d'),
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
