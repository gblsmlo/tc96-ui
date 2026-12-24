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
import { cn } from '@tc96/utils'
import {
  type ReactElement,
  type ReactNode,
  useEffect,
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

function SettingsInputControl({
  field,
  onCommit,
  value,
}: Readonly<{
  field: SettingsInputField
  onCommit: (next: string) => void
  value: string
}>) {
  const [draft, setDraft] = useState(value)
  const [source, setSource] = useState(value)
  if (source !== value) {
    setSource(value)
    setDraft(value)
  }

  return (
    <Input
      aria-label={field.title}
      className="w-56"
      onBlur={() => onCommit(draft)}
      onChange={(event) => setDraft(event.currentTarget.value)}
      onKeyDown={(event) => {
        if (event.key === 'Enter') onCommit(draft)
        if (event.key === 'Escape') setDraft(value)
      }}
      placeholder={field.placeholder}
      value={draft}
    />
  )
}

function SettingsSelectControl({
  field,
  onCommit,
  value,
}: Readonly<{
  field: SettingsSelectField
  onCommit: (next: string) => void
  value: string
}>) {
  return (
    <Select
      items={field.options}
      onValueChange={(next) => {
        if (typeof next === 'string') onCommit(next)
      }}
      value={value}
    >
      <SelectTrigger aria-label={field.title} className="w-44">
        <SelectValue />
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
  onCommit: (next: boolean | string) => void,
): ReactElement {
  switch (field.control) {
    case 'switch':
      return (
        <Switch
          aria-label={field.title}
          checked={value === true}
          onCheckedChange={onCommit}
        />
      )
    case 'input':
      return (
        <SettingsInputControl
          field={field}
          onCommit={onCommit}
          value={typeof value === 'string' ? value : ''}
        />
      )
    case 'select':
      return (
        <SettingsSelectControl
          field={field}
          onCommit={onCommit}
          value={typeof value === 'string' ? value : ''}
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
 * differs from the current one, so it can save on change. The card and the
 * section header stay outside: place it inside a `SettingsSection` when the
 * screen needs them.
 */
export function SettingsFields<S extends AnySettingsSchema>({
  className,
  defaultValue,
  icons,
  onValueChange,
  schema,
  slots,
  value: controlledValue,
}: Readonly<SettingsFieldsProps<S>>): ReactElement {
  const isControlled = controlledValue !== undefined
  const [uncontrolledValue, setUncontrolledValue] = useState<SettingsValue<S>>(
    () => defaultValue ?? defaultSettingsValue(schema),
  )
  const current = isControlled ? controlledValue : uncontrolledValue
  const latest = useRef(current)
  useEffect(() => {
    latest.current = current
  })

  const commit = (id: SettingsFieldIdOf<S>, next: boolean | string) => {
    const previous = (latest.current as Readonly<Record<string, unknown>>)[id]
    if (Object.is(previous, next)) return
    const nextValue = setSettingsField(schema, latest.current, id, next)
    latest.current = nextValue
    if (!isControlled) setUncontrolledValue(nextValue)
    onValueChange?.(nextValue, { id } as SettingsChangeDetails<S>)
  }

  const values = current as Readonly<Record<string, unknown>>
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
        return (
          <SettingsRow
            description={field.description}
            trailing={renderControl(field, values[field.id], (next) =>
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
