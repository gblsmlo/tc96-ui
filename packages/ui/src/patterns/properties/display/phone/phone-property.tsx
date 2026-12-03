'use client'

import { XIcon } from '@phosphor-icons/react'
import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import { Popover, PopoverTrigger } from '@tc96/ui/popover'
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

const PhoneIcon = propertyIcons.phone

type PhoneChangeContext = PropertyListChangeContext<string, string>

/** Props of `PhoneProperty`. */
export interface PhonePropertyProps {
  /** Phone numbers in E.164 format. */
  value: readonly string[]
  /** Called with the next list and a context that carries `added`, `removed` and `previousValue`; runs instead of `onValueChange` when both are set. */
  action?: (value: readonly string[], context: PhoneChangeContext) => void
  /** Accessible name. The trigger reads `<ariaLabel>: <value>` and a read-only value reads as an image with this name. */
  ariaLabel?: string
  /** Classes added to the root element. */
  className?: string
  /** Country names by ISO code for the country list, in the consumer's language; a missing code falls back to the English name. */
  countryNames?: PhoneCountryNames
  /** Country assumed for a number typed in national format. */
  defaultCountry?: PhoneCountryCode
  /** A refusal from the consumer, such as a duplicate in the workspace; format errors are the pattern's own. */
  errorMessage?: string | null
  /** Disables the trigger so it does not open or change. */
  disabled?: boolean
  /** `chips` shows one chip per number and collapses the add trigger to a `+`; `trigger` keeps a single trigger that names the property even when filled. */
  display?: 'chips' | 'trigger'
  /** Closes the add path without making the row read-only: existing numbers stay removable, which serves a contract that keeps a single number. */
  addDisabled?: boolean
  /** Overrides the default texts, merged key by key over `defaultPropertyLabels`. */
  labels?: Partial<PhonePropertyLabels>
  /** Text shown while there is no value; it also names the empty add button. */
  placeholder?: string
  /** Shows the value without letting it change. */
  readOnly?: boolean
  /** BCP 47 tag that orders the country list; defaults to `en-US`. */
  sortLocale?: string
  /** `badge` fills the surface; `plain` draws inline text with no fill. */
  variant?: PropertyVariant
  /** Called with the next list of numbers. */
  onValueChange?: (value: readonly string[]) => void
}

/**
 * Telefones como fileira de chips, no mesmo gatilho de `TagsProperty`: vazia, o
 * gatilho se explica ("Adicionar telefone"); com números na fileira o contexto
 * já está dado e sobra o `+`, sem repetir a palavra ao lado de cada um.
 *
 * A diferença para Tags é a origem do valor: tag vem de catálogo fechado e o
 * popup é uma lista; telefone é digitado, e o popup é um campo. O componente não
 * valida formato — quem consome conhece o contrato do próprio domínio e devolve
 * a recusa por `errorMessage`.
 */
export function PhoneProperty({
  action,
  addDisabled = false,
  ariaLabel = defaultPropertyAriaLabels.phone,
  className,
  countryNames,
  defaultCountry,
  disabled = false,
  display = 'chips',
  errorMessage = null,
  labels: labelOverrides,
  onValueChange,
  placeholder = defaultPropertyPlaceholders.phone,
  readOnly = false,
  sortLocale,
  value,
  variant = 'plain',
}: Readonly<PhonePropertyProps>) {
  const labels = resolvePropertyLabels(
    defaultPropertyLabels.phone,
    labelOverrides,
  )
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
