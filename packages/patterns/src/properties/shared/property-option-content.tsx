import { cn } from '@tc96/utils'
import {
  type PropertyIcon,
  type PropertyOption,
  propertyToneClassName,
} from './property-catalog'

export function PropertyOptionContent({
  fallbackIcon,
  label,
  option,
}: Readonly<{
  fallbackIcon?: PropertyIcon
  label: string
  option?: PropertyOption
}>) {
  const Icon = option?.icon ?? fallbackIcon

  return (
    <span className="flex min-w-0 items-center gap-1.5">
      {option?.imageUrl ? (
        <img
          alt=""
          className="size-4 shrink-0 rounded-sm object-contain"
          data-slot="property-image"
          src={option.imageUrl}
        />
      ) : Icon ? (
        <Icon
          aria-hidden
          className={cn(
            'size-4',
            option?.tone ? propertyToneClassName[option.tone] : undefined,
          )}
          data-slot="property-icon"
          weight={option?.weight}
        />
      ) : null}
      <span className="truncate" title={label}>
        {label}
      </span>
    </span>
  )
}
