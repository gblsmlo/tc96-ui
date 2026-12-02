import {
  type AttachmentType,
  attachmentTypeAppearance,
} from '@tc96/ui/lib/vocabulary'
import { cn } from '@tc96/utils'
import { propertyToneClassName } from '../../shared/property-catalog'

export type { AttachmentType }

/** Props of `AttachmentTypeIcon`. */
export interface AttachmentTypeIconProps {
  /** Kind of attachment, which picks the icon. */
  type: AttachmentType
  /** Classes added to the icon. */
  className?: string
}

/** Icon of an attachment type, with the type's color. */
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
