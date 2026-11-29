import {
  type PropertyTone,
  propertyToneClassName,
} from '@tc96/ui/lib/property-tone'
import type { VocabularyAppearance } from '@tc96/ui/lib/vocabulary'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'

export { type PropertyTone, propertyToneClassName }

export type PropertyMeta = VocabularyAppearance

export interface PropertyMetaIconProps {
  className?: string
  meta: PropertyMeta
}

export function PropertyMetaIcon({
  className,
  meta,
}: Readonly<PropertyMetaIconProps>): ReactElement {
  const { icon: Icon, tone, weight } = meta

  return (
    <Icon
      aria-hidden="true"
      className={cn(propertyToneClassName[tone], className)}
      data-slot="property-meta-icon"
      data-tone={tone}
      weight={weight}
    />
  )
}
