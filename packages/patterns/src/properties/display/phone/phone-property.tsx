'use client'

import { XIcon } from '@phosphor-icons/react'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { Popover, PopoverTrigger } from '@tc96/primitives/popover'
import { cn } from '@tc96/utils'
import { useEntryListEditor } from '../../hooks/use-entry-list-editor'
import { createEntryParser } from '../../shared/lib/entry-parser'
import { emitChange, isEditable } from '../../shared/lib/property-change'
import { PropertyAddTrigger } from '../../shared/property-add-trigger'
import type { PropertyListChangeContext } from '../../shared/property-catalog'
import { PropertyEntryForm } from '../../shared/property-entry-form'
import {
  defaultPropertyAriaLabels,
  defaultPropertyLabels,
  defaultPropertyPlaceholders,
  type PhonePropertyLabels,
  resolvePropertyLabels,
} from '../../shared/property-labels'
import { PropertyRow } from '../../shared/property-row'
import {
  PropertySurface,
  type PropertyVariant,
} from '../../shared/property-surface'
import { IconLabelProperty } from '../icon-label/icon-label-property'
import {
  type PhoneCountryCode,
  type PhoneCountryNames,
  PhoneInput,
  phoneNumberSchema,
} from '../phone-input/index'
import { internationalPhoneLabel } from '../phone-input/phone-number'
import { usePatternTexts } from '../../../locale/use-pattern-texts'

const PhoneIcon = propertyIcons.phone

type PhoneChangeContext = PropertyListChangeContext<string, string>

export interface PhonePropertyProps {
  /** The numbers, in E.164. */
  value: readonly string[]
  action?: (value: readonly string[], context: PhoneChangeContext) => void
  /** Names the row, or prefixes the summary of the `trigger` display. */
  ariaLabel?: string
  className?: string
  countryNames?: PhoneCountryNames
  /** Country of a number typed in the national format. */
  defaultCountry?: PhoneCountryCode
  /** Shown in the open popup. */
  errorMessage?: string | null
  disabled?: boolean
  display?: 'chips' | 'trigger'
  addDisabled?: boolean
  labels?: Partial<PhonePropertyLabels>
  placeholder?: string
  readOnly?: boolean
  sortLocale?: string
  /** Styles the read-only row, not the editable chips. */
  variant?: PropertyVariant
  onValueChange?: (value: readonly string[]) => void
}

export function PhoneProperty({
  action,
  addDisabled = false,
  ariaLabel: ariaLabelProp,
  className,
  countryNames,
  defaultCountry,
  disabled = false,
  display = 'chips',
  errorMessage = null,
  labels: labelOverrides,
  onValueChange,
  placeholder: placeholderProp,
  readOnly = false,
  sortLocale,
  value,
  variant = 'plain',
}: Readonly<PhonePropertyProps>) {
  const texts = usePatternTexts('properties', defaultPropertyLabels)
  const names = usePatternTexts('propertyNames', defaultPropertyAriaLabels)
  const placeholders = usePatternTexts(
    'propertyPlaceholders',
    defaultPropertyPlaceholders,
  )
  const ariaLabel = ariaLabelProp ?? names.phone
  const placeholder = placeholderProp ?? placeholders.phone
  const labels = resolvePropertyLabels(texts.phone, labelOverrides)
  const parsePhone = createEntryParser(
    phoneNumberSchema({
      invalidMessage: labels.invalid,
      requiredMessage: labels.required,
    }),
    labels.invalid,
  )

  const commit = (next: readonly string[], context: PhoneChangeContext) =>
    emitChange({ action, onValueChange }, next, context)

  const editor = useEntryListEditor({
    duplicateMessage: labels.duplicate,
    limit: labels.entries.length,
    onCommit: commit,
    parse: parsePhone,
    value,
  })

  if (!isEditable({ action, onValueChange, readOnly })) {
    return (
      <PropertyRow
        ariaLabel={ariaLabel}
        className={cn('flex flex-wrap gap-3', className)}
        slot="phone-property"
        variant={variant}
      >
        {value.length > 0 ? (
          value.map((phone) => (
            <IconLabelProperty
              icon={PhoneIcon}
              key={phone}
              label={internationalPhoneLabel(phone)}
              variant={variant}
            />
          ))
        ) : (
          <PropertySurface muted variant={variant}>
            {placeholder}
          </PropertySurface>
        )}
      </PropertyRow>
    )
  }

  const entryForm = (
    <PropertyEntryForm
      canAddAnother={editor.canAddAnother}
      drafts={editor.drafts}
      errorMessage={errorMessage}
      errors={editor.errors}
      labels={labels}
      onAdd={editor.addDraft}
      onChange={editor.setDraft}
      onRemove={editor.removeDraft}
      onSave={editor.save}
      renderField={(field) => (
        <PhoneInput
          ariaLabel={field.ariaLabel}
          countryNames={countryNames}
          defaultCountry={defaultCountry}
          invalid={field.invalid}
          labels={labels}
          onKeyDown={field.onKeyDown}
          onValueChange={(next) => field.onChange(next ?? '')}
          placeholder={labels.inputPlaceholder}
          sortLocale={sortLocale}
          value={field.draft || null}
        />
      )}
    />
  )

  const [first] = value
  const summary = first
    ? value.length > 1
      ? `${internationalPhoneLabel(first)} +${value.length - 1}`
      : internationalPhoneLabel(first)
    : placeholder

  if (display === 'trigger') {
    return (
      <Popover onOpenChange={editor.onOpenChange} open={editor.open}>
        <PopoverTrigger
          render={
            <PropertySurface
              aria-label={
                value.length > 0 ? `${ariaLabel}: ${summary}` : ariaLabel
              }
              className={cn('max-w-full', className)}
              muted={value.length === 0}
              render={<button disabled={disabled} type="button" />}
              variant={variant === 'plain' ? 'plain' : 'badge'}
            >
              <PhoneIcon
                aria-hidden="true"
                className="size-4"
                data-slot="property-icon"
              />
              <span className="truncate">{summary}</span>
            </PropertySurface>
          }
        />
        {entryForm}
      </Popover>
    )
  }

  return (
    <PropertyRow
      ariaLabel={ariaLabel}
      className={cn('flex flex-wrap items-center gap-1', className)}
      slot="phone-property"
      variant={variant}
    >
      {value.map((phone) => (
        <IconLabelProperty
          className="pe-0"
          icon={PhoneIcon}
          key={phone}
          label={internationalPhoneLabel(phone)}
          trailing={
            <button
              aria-label={`${labels.remove} ${internationalPhoneLabel(phone)}`}
              className="flex size-6 shrink-0 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              disabled={disabled}
              onClick={() =>
                commit(
                  value.filter((current) => current !== phone),
                  { added: null, previousValue: value, removed: phone },
                )
              }
              type="button"
            >
              <XIcon aria-hidden="true" className="size-4" />
            </button>
          }
        />
      ))}

      {addDisabled ? null : (
        <Popover onOpenChange={editor.onOpenChange} open={editor.open}>
          <PopoverTrigger
            render={
              <PropertyAddTrigger
                addLabel={labels.add}
                disabled={disabled}
                hasValue={value.length > 0}
                icon={PhoneIcon}
                placeholder={placeholder}
              />
            }
          />
          {entryForm}
        </Popover>
      )}
    </PropertyRow>
  )
}
