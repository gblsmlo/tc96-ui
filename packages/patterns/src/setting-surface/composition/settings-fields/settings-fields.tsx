'use client'

import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import { Input } from '@tc96/primitives/input'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { Switch } from '@tc96/primitives/switch'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import {
  type ReactElement,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'
import type { SettingsFieldsProps, SettingsIconMap } from '../../core'
import {
  type AnySettingsSchema,
  defaultSettingsValue,
  type SettingsChangeDetails,
  type SettingsFieldIdOf,
  type SettingsInputField,
  type SettingsSelectField,
  type SettingsValue,
  type SettingsValueField,
  setSettingsField,
} from '../../lib/settings-schema'
import { SettingsRow } from '../settings-row'

const vocabularyIcons: SettingsIconMap = propertyIcons

function resolveIcon(
  name: string | undefined,
  icons: SettingsIconMap | undefined,
): PhosphorIcon | undefined {
  if (name === undefined) return undefined
  if (icons && Object.hasOwn(icons, name)) return icons[name]
  return Object.hasOwn(vocabularyIcons, name)
    ? vocabularyIcons[name]
    : undefined
}

interface ControlState {
  describedBy: string | undefined
  disabled: boolean
  invalid: boolean
}

function SettingsInputControl({
  field,
  onCommit,
  state,
  value,
}: Readonly<{
  field: SettingsInputField
  onCommit: (next: string) => void
  state: ControlState
  value: string
}>) {
  const [draft, setDraft] = useState(value)
  const [source, setSource] = useState(value)
  if (source !== value) {
    setSource(value)
    setDraft(value)
  }

  const input = (
    <Input
      aria-describedby={state.describedBy}
      aria-invalid={state.invalid || undefined}
      aria-label={field.unit ? `${field.title} (${field.unit})` : field.title}
      className={field.unit ? 'w-24' : 'w-56'}
      disabled={state.disabled}
      inputMode={field.inputMode}
      onBlur={() => onCommit(draft)}
      onChange={(event) => setDraft(event.currentTarget.value)}
      onKeyDown={(event) => {
        if (event.key === 'Enter') onCommit(draft)
        if (event.key !== 'Escape') return
        setDraft(value)
        if (state.invalid) onCommit(value)
      }}
      placeholder={field.placeholder}
      value={draft}
    />
  )
  if (!field.unit) return input
  return (
    <>
      {input}
      <Text
        foreground="muted"
        render={<span aria-hidden="true">{field.unit}</span>}
        size="sm"
      />
    </>
  )
}

function SettingsSelectControl({
  field,
  onCommit,
  state,
  value,
}: Readonly<{
  field: SettingsSelectField
  onCommit: (next: string) => void
  state: ControlState
  value: string | null
}>) {
  return (
    <Select
      disabled={state.disabled}
      items={field.options}
      onValueChange={(next) => {
        if (typeof next === 'string') onCommit(next)
      }}
      value={value}
    >
      <SelectTrigger
        aria-describedby={state.describedBy}
        aria-invalid={state.invalid || undefined}
        aria-label={field.title}
        className="w-44"
      >
        <SelectValue placeholder={field.placeholder} />
      </SelectTrigger>
      <SelectPopup listProps={{ 'aria-label': field.title }}>
        {field.options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  )
}

function renderControl(
  field: SettingsValueField,
  value: unknown,
  state: ControlState,
  onCommit: (next: boolean | string) => void,
): ReactElement {
  switch (field.control) {
    case 'switch':
      return (
        <Switch
          aria-describedby={state.describedBy}
          aria-invalid={state.invalid || undefined}
          aria-label={field.title}
          checked={value === true}
          disabled={state.disabled}
          onCheckedChange={onCommit}
        />
      )
    case 'input':
      return (
        <SettingsInputControl
          field={field}
          onCommit={onCommit}
          state={state}
          value={typeof value === 'string' ? value : ''}
        />
      )
    case 'select':
      return (
        <SettingsSelectControl
          field={field}
          onCommit={onCommit}
          state={state}
          value={typeof value === 'string' ? value : null}
        />
      )
  }
}

/**
 * The rows of a settings screen from a schema and one value: each field is a
 * `SettingsRow` with its icon, title, description and control (switch, input
 * or select). A `slot` field is an empty place in the list: it renders the
 * consumer's content from `slots`, such as a list of `SettingsCollapsed` groups,
 * with no row around it. `onValueChange` fires only when a field's value
 * differs from the current one, so it can save on change; what the save refuses
 * comes back in `errors`. The card and the
 * section header stay outside: place it inside a `SettingsSection` when the
 * screen needs them.
 */
export function SettingsFields<S extends AnySettingsSchema>({
  className,
  defaultValue,
  disabled = false,
  errors,
  icons,
  onValueChange,
  schema,
  slots,
  value: controlledValue,
}: Readonly<SettingsFieldsProps<S>>): ReactElement {
  const fieldsId = useId()
  const isControlled = controlledValue !== undefined
  const [uncontrolledValue, setUncontrolledValue] = useState<SettingsValue<S>>(
    () => defaultValue ?? defaultSettingsValue(schema),
  )
  const current = isControlled ? controlledValue : uncontrolledValue
  const latest = useRef(current)
  useEffect(() => {
    latest.current = current
  })

  const refusals = (errors ?? {}) as Readonly<
    Record<string, ReactNode | undefined>
  >
  const commit = (id: SettingsFieldIdOf<S>, next: boolean | string) => {
    const previous = (latest.current as Readonly<Record<string, unknown>>)[id]
    if (Object.is(previous, next) && !refusals[id]) return
    const nextValue = setSettingsField(schema, latest.current, id, next)
    latest.current = nextValue
    if (!isControlled) setUncontrolledValue(nextValue)
    onValueChange?.(nextValue, { id } as SettingsChangeDetails<S>)
  }

  const values = current as Readonly<Record<string, unknown>>
  const isDisabled = (id: string) =>
    typeof disabled === 'boolean'
      ? disabled
      : (disabled as readonly string[]).includes(id)
  const slotContent = (slots ?? {}) as Readonly<
    Record<string, ReactNode | undefined>
  >

  return (
    <div
      className={cn('flex flex-col divide-y', className)}
      data-slot="settings-fields"
    >
      {schema.fields.map((field) => {
        if (field.control === 'slot') {
          const content = slotContent[field.id]
          if (content === undefined || content === null) return null
          return (
            <div
              data-field={field.id}
              data-slot="settings-fields-slot"
              key={field.id}
            >
              {content}
            </div>
          )
        }
        const Icon = resolveIcon(field.icon, icons)
        const refusal = refusals[field.id] || undefined
        const descriptionId = `${fieldsId}-${field.id}`
        const state = {
          describedBy: refusal || field.description ? descriptionId : undefined,
          disabled: isDisabled(field.id),
          invalid: refusal !== undefined,
        }
        return (
          <SettingsRow
            description={
              refusal ? (
                <span
                  className="text-destructive-foreground"
                  data-slot="settings-fields-error"
                  id={descriptionId}
                  role="alert"
                >
                  {refusal}
                </span>
              ) : field.description ? (
                <span id={descriptionId}>{field.description}</span>
              ) : undefined
            }
            trailing={renderControl(field, values[field.id], state, (next) =>
              commit(field.id as SettingsFieldIdOf<S>, next),
            )}
            key={field.id}
            leading={Icon ? <Icon aria-hidden="true" /> : undefined}
            title={field.title}
          />
        )
      })}
    </div>
  )
}
