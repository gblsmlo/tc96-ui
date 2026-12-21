import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { resolveInitials } from '@tc96/core/helpers/initials'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement } from 'react'

/** A person shown in an `AvatarStack`. */
export interface AvatarStackPerson {
  /**
   * Initials shown when there is no image; derived from `label` when omitted.
   */
  fallback?: string
  /** Stable key of the person. */
  id: string
  /** Avatar image address. */
  imageUrl?: string
  /** Name read by screen readers. */
  label: string
}

/** Avatar size of an `AvatarStack`. */
export type AvatarStackSize = 'default' | 'sm'

const avatarClassNames: Record<AvatarStackSize, string | undefined> = {
  default: undefined,
  sm: '[--avatar-size:--spacing(6)] text-[0.625rem]',
}

const overflowClassNames: Record<AvatarStackSize, string> = {
  default: 'size-8 text-xs',
  sm: 'size-6 text-[0.625rem]',
}

/** Props of `AvatarStack`. */
export interface AvatarStackProps extends Omit<
  ComponentProps<'ul'>,
  'children'
> {
  /** Accessible name of the list. Defaults to `Pessoas`. */
  'aria-label'?: string
  /** How many avatars are shown before the `+N` chip. Defaults to 3. */
  max?: number
  /** People in display order. */
  people: readonly AvatarStackPerson[]
  /** Size of the avatars and of the overflow chip. Defaults to `default`. */
  size?: AvatarStackSize
}

/** Overlapping avatars with a `+N` chip for the people that do not fit. */
export function AvatarStack({
  'aria-label': ariaLabel = 'Pessoas',
  className,
  max = 3,
  people,
  size = 'default',
  ...props
}: Readonly<AvatarStackProps>): ReactElement {
  const shown = people.slice(0, max)
  const hidden = people.slice(max)

  return (
    <ul
      aria-label={ariaLabel}
      className={cn('flex items-center -space-x-2', className)}
      data-slot="avatar-stack"
      {...props}
    >
      {shown.map((person) => (
        <li
          className="flex rounded-full border border-input bg-card"
          key={person.id}
        >
          <Avatar className={avatarClassNames[size]} data-size={size}>
            {person.imageUrl ? (
              <AvatarImage alt="" src={person.imageUrl} />
            ) : null}
            <AvatarFallback>{resolveInitials(person)}</AvatarFallback>
          </Avatar>
          <span className="sr-only">{person.label}</span>
        </li>
      ))}
      {hidden.length ? (
        <li className="flex rounded-full border border-input bg-card">
          <span
            className={cn(
              'inline-flex shrink-0 items-center justify-center rounded-full bg-muted font-medium text-muted-foreground tabular-nums',
              overflowClassNames[size],
            )}
            data-slot="avatar-stack-overflow"
          >
            <span aria-hidden="true">+{hidden.length}</span>
            <span className="sr-only">
              {hidden.map((person) => person.label).join(', ')}
            </span>
          </span>
        </li>
      ) : null}
    </ul>
  )
}
