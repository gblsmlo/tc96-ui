'use client'

import { cn } from '@tc96/utils'
import { Children, type ReactNode } from 'react'
import { PropertyAddTrigger } from '../../shared/property-add-trigger'
import type { PropertyIcon } from '../../shared/property-catalog'
import { PropertyRow } from '../../shared/property-row'

/** The action trigger of `AttachmentsProperty`. */
export interface AttachmentsPropertyAction {
  /** Text and accessible name of the trigger. */
  label: string
  /** Called when the trigger is pressed. */
  onSelect: () => void
  /** Disables the trigger. */
  disabled?: boolean
  /** Icon of the trigger. */
  icon?: PropertyIcon
}

/** Props of `AttachmentsProperty`. */
export interface AttachmentsPropertyProps {
  /** The `AttachmentProperty` items to show. */
  children?: ReactNode
  /** Trigger that adds an attachment; it stays unmuted even with no attachments. */
  action?: AttachmentsPropertyAction
  /** Names the `fieldset` that wraps the attachments. */
  ariaLabel?: string
  /** Classes added to the root element. */
  className?: string
}

/** A row of `AttachmentProperty` children with an optional action trigger that adds one. */
export function AttachmentsProperty({
  action,
  ariaLabel,
  children,
  className,
}: Readonly<AttachmentsPropertyProps>) {
  const hasAttachments = Children.count(children) > 0

  return (
    <PropertyRow
      ariaLabel={ariaLabel}
      className={cn('flex flex-wrap items-center gap-x-1 gap-y-0.5', className)}
      slot="attachments-property"
    >
      {children}
      {action ? (
        <PropertyAddTrigger
          addLabel={action.label}
          className="text-muted-foreground"
          disabled={action.disabled}
          hasValue={hasAttachments}
          icon={action.icon}
          muted={false}
          onClick={action.onSelect}
          placeholder={action.label}
        />
      ) : null}
    </PropertyRow>
  )
}
