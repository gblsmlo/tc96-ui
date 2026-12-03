'use client'

import { XIcon } from '@phosphor-icons/react'
import { cn } from '@tc96/utils'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import {
  type AttachmentPropertyLabels,
  defaultPropertyLabels,
  resolvePropertyLabels,
} from '../../shared/property-labels'
import { PropertySurface } from '../../shared/property-surface'
import { IconLabelProperty } from '../icon-label/icon-label-property'
import { type AttachmentType, AttachmentTypeIcon } from './attachment-type'

/** Props of `AttachmentProperty`; it also takes every prop of an `a`, except `children` and `download`. */
export interface AttachmentPropertyProps
  extends Omit<ComponentPropsWithoutRef<'a'>, 'children' | 'download'> {
  /** How the link opens: as a regular anchor or as a download. */
  action?: 'anchor' | 'download'
  /** Name of the attachment. */
  label: ReactNode
  /** Overrides the texts, merged over `defaultPropertyLabels.attachment`. */
  labels?: Partial<AttachmentPropertyLabels>
  /** Called by the remove button; without it there is no remove button. */
  onRemove?: () => void
  /** Accessible name of the remove button, final text as the consumer wants it read; defaults to `labels.remove`. */
  removeLabel?: string
  /** Kind of attachment, which picks the icon. */
  type?: AttachmentType
}

/** One attachment: a link with its type icon and label, and a remove button when `onRemove` is set. */
export function AttachmentProperty({
  action = 'anchor',
  className,
  label,
  labels: labelOverrides,
  onRemove,
  removeLabel,
  type,
  ...props
}: Readonly<AttachmentPropertyProps>) {
  const labels = resolvePropertyLabels(
    defaultPropertyLabels.attachment,
    labelOverrides,
  )

  return (
    <PropertySurface
      className={cn('max-w-full', onRemove && 'pe-0', className)}
      data-slot="attachment-property"
    >
      <IconLabelProperty
        label={label}
        leading={
          type ? <AttachmentTypeIcon aria-hidden="true" type={type} /> : null
        }
        render={
          <a
            data-slot="attachment-property-link"
            download={action === 'download' ? true : undefined}
            {...props}
          />
        }
        variant="plain"
      />
      {onRemove ? (
        <button
          aria-label={removeLabel ?? labels.remove}
          className="h-full shrink-0 cursor-pointer px-1.5 opacity-80 transition-opacity hover:opacity-100"
          data-slot="attachment-property-remove"
          onClick={onRemove}
          type="button"
        >
          <XIcon aria-hidden="true" />
        </button>
      ) : null}
    </PropertySurface>
  )
}
