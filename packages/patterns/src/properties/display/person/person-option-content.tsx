'use client'

import { UserIcon } from '@phosphor-icons/react'
import { resolveInitials } from '@tc96/core/helpers/initials'
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  type AvatarSize,
} from '@tc96/primitives/avatar'
import type { PropertyOption } from '../../shared/property-catalog'

export type PersonAvatarSize = AvatarSize

export interface PersonPropertyOption<
  TValue extends string = string,
> extends PropertyOption<TValue> {
  fallback?: string
  supportingLabel?: string
}

export function PersonAvatar({
  option,
  size,
}: Readonly<{
  option: PersonPropertyOption | null
  size?: PersonAvatarSize
}>) {
  const initial = option ? (Array.from(resolveInitials(option))[0] ?? '') : null
  return (
    <Avatar
      className={size ? undefined : '[--avatar-size:--spacing(4)]'}
      size={size}
    >
      {option?.imageUrl ? <AvatarImage alt="" src={option.imageUrl} /> : null}
      <AvatarFallback className="border border-input">
        {initial ?? (
          <UserIcon aria-hidden className={size ? 'size-4' : 'size-2.5'} />
        )}
      </AvatarFallback>
    </Avatar>
  )
}

export function PersonOptionContent({
  option,
  size,
}: Readonly<{
  option: PersonPropertyOption
  size?: PersonAvatarSize
}>) {
  return (
    <span className="flex min-w-0 items-center gap-1.5">
      <PersonAvatar option={option} size={size} />
      <span className="min-w-0 truncate" title={option.label}>
        {option.label}
      </span>
      {option.supportingLabel ? (
        <span
          className="hidden min-w-0 shrink-[999] truncate text-muted-foreground text-xs in-data-[slot=combobox-chip]:text-foreground/72 sm:inline"
          title={option.supportingLabel}
        >
          {option.supportingLabel}
        </span>
      ) : null}
    </span>
  )
}
