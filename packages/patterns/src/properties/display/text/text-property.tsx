'use client'

import { PlusIcon } from '@phosphor-icons/react'
import { cn } from '@tc96/utils'
import { useState } from 'react'
import type { PropertyIcon } from '../../shared/property-catalog'
import {
  defaultPropertyLabels,
  resolvePropertyLabels,
  type TextPropertyLabels,
} from '../../shared/property-labels'
import {
  PropertySurface,
  type PropertyVariant,
} from '../../shared/property-surface'
import {
  PropertyCopyButton,
  type PropertyCopyText,
} from '../../shared/property-copy-button'
import {
  externalHref,
  PropertyLinkButton,
} from '../../shared/property-link-button'
import type { PropertyTrailingVisibility } from '../../shared/property-trailing'
import { EditableText } from '../editable-text/index'
import { IconLabelProperty } from '../icon-label/icon-label-property'
import { usePatternTexts } from '../../../locale/use-pattern-texts'

export type TextPropertyEditing = 'inline' | 'trigger'

export interface TextPropertyProps {
  value: string | null
  /** Prefixes the value in the accessible name, and names the field. */
  ariaLabel?: string
  className?: string
  /** Adds a copy button after the value. */
  copyable?: boolean
  /** Called by the copy button for the text to copy, when the value on screen is not whole, such as a masked document; a promise is awaited, and `undefined` copies the value. */
  copyText?: PropertyCopyText
  /** Shows the value read-only, even with `onCommit`. */
  disabled?: boolean
  editing?: TextPropertyEditing
  icon?: PropertyIcon
  iconClassName?: string
  labels?: Partial<TextPropertyLabels>
  /** The value is a web address: a button at the end opens it in a new tab. */
  link?: boolean
  /** `hover` hides the copy button until the property is hovered or focused by keyboard; a touch screen always shows it. By default `hover` on `plain` and `always` on `badge`. */
  trailingVisibility?: PropertyTrailingVisibility
  variant?: PropertyVariant
  onCommit?: (value: string | null) => void
}

export function TextProperty({
  ariaLabel,
  className,
  copyable = false,
  copyText,
  disabled = false,
  editing = 'trigger',
  icon: Icon,
  iconClassName,
  labels: labelOverrides,
  link = false,
  trailingVisibility,
  value,
  variant = 'badge',
  onCommit,
}: Readonly<TextPropertyProps>) {
  const texts = usePatternTexts('properties', defaultPropertyLabels)
  const [editingInline, setEditingInline] = useState(false)
  const labels = resolvePropertyLabels(texts.text, labelOverrides)
  const { fallback } = labels
  const text = value?.trim() || null
  const copiable = copyable && Boolean(text)
  const href = link ? externalHref(text) : null
  const hasTrailing = copiable || href !== null
  const editable = Boolean(onCommit) && !disabled

  const commit = (next: string | null) => {
    setEditingInline(false)
    onCommit?.(next)
  }

  if (editable && !text && editing === 'trigger' && !editingInline) {
    return (
      <PropertySurface
        aria-label={labels.add ?? fallback}
        className={className}
        muted
        onClick={() => setEditingInline(true)}
        render={<button type="button" />}
        variant={variant}
      >
        <PlusIcon aria-hidden="true" className="size-4" />
        {fallback}
      </PropertySurface>
    )
  }

  const label =
    editable && (editing === 'inline' || editingInline) ? (
      <EditableText
        ariaLabel={ariaLabel ?? fallback}
        autoFocus={editingInline}
        className="field-sizing-content w-auto min-w-[1ch] max-w-full"
        onCommit={commit}
        placeholder={labels.inputPlaceholder ?? fallback}
        size="sm"
        value={text}
      />
    ) : (
      (text ?? fallback)
    )

  return (
    <IconLabelProperty
      ariaLabel={typeof label === 'string' ? ariaLabel : undefined}
      className={cn(hasTrailing && 'pe-0', className)}
      icon={Icon}
      iconClassName={iconClassName}
      label={label}
      muted={!text}
      trailing={
        hasTrailing && text ? (
          <>
            {copiable ? (
              <PropertyCopyButton
                copyText={copyText}
                key={text}
                label={labels.copy}
                text={text}
              />
            ) : null}
            {href ? (
              <PropertyLinkButton href={href} label={labels.open} />
            ) : null}
          </>
        ) : null
      }
      trailingVisibility={trailingVisibility}
      variant={variant}
    />
  )
}
