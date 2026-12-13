import {
  type AttachmentType,
  attachmentTypeAppearance,
} from '@tc96/primitives/lib/vocabulary'
import { cn } from '@tc96/utils'
import { propertyToneClassName } from '../../shared/property-catalog'

export type { AttachmentType }

export interface AttachmentTypeIconProps {
  type: AttachmentType
  className?: string
}

export function AttachmentTypeIcon({
  className,
  type,
}: Readonly<AttachmentTypeIconProps>) {
  const { icon: Icon, tone } = attachmentTypeAppearance[type]

  return (
    <Icon
      aria-hidden="true"
      className={cn('size-4 shrink-0', propertyToneClassName[tone], className)}
      data-attachment-type={type}
      data-slot="attachment-type-icon"
    />
  )
}
