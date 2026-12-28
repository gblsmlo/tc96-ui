'use client'

import { CheckIcon, CopyIcon, PlusIcon } from '@phosphor-icons/react'
import { copyToClipboard } from '@tc96/core/helpers/clipboard'
import { cn } from '@tc96/utils'
import { useEffect, useState } from 'react'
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
import type { PropertyTrailingVisibility } from '../../shared/property-trailing'
import { EditableText } from '../editable-text/index'
import { IconLabelProperty } from '../icon-label/icon-label-property'

export type TextPropertyEditing = 'inline' | 'trigger'

export interface TextPropertyProps {
  value: string | null
  ariaLabel?: string
  className?: string
  copyable?: boolean
  disabled?: boolean
  editing?: TextPropertyEditing
  icon?: PropertyIcon
  iconClassName?: string
  labels?: Partial<TextPropertyLabels>
  /** `hover` hides the copy button until the property is hovered or focused by keyboard; a touch screen always shows it. By default `hover` on `plain` and `always` on `badge`. */
  trailingVisibility?: PropertyTrailingVisibility
  variant?: PropertyVariant
  onCommit?: (value: string | null) => void
}

const copiedFeedbackMs = 2000

const copyIconClassName =
  'col-start-1 row-start-1 size-4 transition-[opacity,scale] duration-normal ease-spring'

function CopyButton({
  label,
  text,
}: Readonly<{ label: string; text: string }>) {
  const [copiedAt, setCopiedAt] = useState<number | null>(null)
  const copied = copiedAt !== null

  useEffect(() => {
    if (copiedAt === null) return
    const timeout = setTimeout(() => setCopiedAt(null), copiedFeedbackMs)
    return () => clearTimeout(timeout)
  }, [copiedAt])

  return (
    <button
      aria-label={label}
      className="grid h-full shrink-0 cursor-pointer place-items-center px-1.5 opacity-80 transition-[opacity,scale] duration-fast ease-out hover:opacity-100 active:scale-85"
      data-copied={copied || undefined}
      data-slot="text-property-copy"
      onClick={() =>
        void copyToClipboard(text)?.then(
          () => setCopiedAt(Date.now()),
          () => undefined,
        )
      }
      type="button"
    >
      <CopyIcon
        aria-hidden="true"
        className={cn(copyIconClassName, copied && 'scale-50 opacity-0')}
      />
      <CheckIcon
        aria-hidden="true"
        className={cn(copyIconClassName, !copied && 'scale-50 opacity-0')}
      />
    </button>
  )
}

export function TextProperty({
  ariaLabel,
  className,
  copyable = false,
  disabled = false,
  editing = 'trigger',
  icon: Icon,
  iconClassName,
  labels: labelOverrides,
  trailingVisibility,
  value,
  variant = 'badge',
  onCommit,
}: Readonly<TextPropertyProps>) {
  const [editingInline, setEditingInline] = useState(false)
  const labels = resolvePropertyLabels(
    defaultPropertyLabels.text,
    labelOverrides,
  )
  const { fallback } = labels
  const text = value?.trim() || null
  const copiable = copyable && Boolean(text)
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
      className={cn(copiable && 'pe-0', className)}
      icon={Icon}
      iconClassName={iconClassName}
      label={label}
      muted={!text}
      trailing={
        copiable && text ? (
          <CopyButton key={text} label={labels.copy} text={text} />
        ) : null
      }
      trailingVisibility={trailingVisibility}
      variant={variant}
    />
  )
}
