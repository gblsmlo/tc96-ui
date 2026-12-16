import { MagnifyingGlassIcon, PuzzlePieceIcon } from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxTrigger,
  ComboboxValue,
} from '@tc96/primitives/combobox'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import {
  Select,
  SelectButton,
  type SelectButtonProps,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectLabel,
  SelectPopup,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { type FormEvent, Fragment, useId } from 'react'

export type SelectSizeName = NonNullable<SelectButtonProps['size']>

export const selectSizeNames = [
  'sm',
  'default',
  'lg',
] as const satisfies readonly SelectSizeName[]

export type SelectSideName = 'bottom' | 'top' | 'left' | 'right'

export type SelectAlignName = 'start' | 'center' | 'end'

export interface SelectOption {
  label: string
  value: string
}

export interface SelectOptionGroup {
  items: SelectOption[]
  label: string
}

export const selectOptionGroups: SelectOptionGroup[] = [
  {
    items: [
      { label: 'Next.js', value: 'next' },
      { label: 'Vite', value: 'vite' },
      { label: 'Astro', value: 'astro' },
    ],
    label: 'Frontend',
  },
  {
    items: [
      { label: 'Express', value: 'express' },
      { label: 'NestJS', value: 'nestjs' },
      { label: 'Fastify', value: 'fastify' },
    ],
    label: 'Backend',
  },
]

export const selectOptions: SelectOption[] = selectOptionGroups.flatMap(
  (group) => group.items,
)

export interface SelectControls {
  align: SelectAlignName
  alignItemWithTrigger: boolean
  disabled: boolean
  groups: boolean
  icon: boolean
  invalid: boolean
  label: string
  multiple: boolean
  open: boolean
  placeholder: string
  side: SelectSideName
  size: SelectSizeName
  value: string
}

export const selectControlArgs: SelectControls = {
  align: 'start',
  alignItemWithTrigger: false,
  disabled: false,
  groups: false,
  icon: false,
  invalid: false,
  label: 'Framework',
  multiple: false,
  open: false,
  placeholder: 'Select a framework',
  side: 'bottom',
  size: 'default',
  value: 'none',
}

type ChangeHandler<Value> = (value: Value, details: unknown) => void

export interface SelectStoryArgs extends Partial<Omit<SelectControls, 'open'>> {
  defaultOpen?: boolean
  defaultValue?: string[]
  disabledValue?: string
  onOpenChange?: ChangeHandler<boolean>
  onValueChange?: ChangeHandler<unknown>
}

export const selectArgs = {
  defaultOpen: false,
  disabled: false,
  multiple: false,
}

export const selectedArgs = { value: 'next' }

export const multipleSelectedArgs = {
  defaultValue: ['next', 'vite'],
  multiple: true,
}

export const disabledOptionArgs = { disabledValue: 'vite' }

export const SelectCanvas: Decorator = (Story) => (
  <div className="w-64 max-w-full">
    <Story />
  </div>
)

type PopupProps = Pick<
  SelectControls,
  'align' | 'alignItemWithTrigger' | 'groups' | 'side'
> & { disabledValue?: string }

type TriggerProps = Pick<
  SelectControls,
  'icon' | 'invalid' | 'label' | 'multiple' | 'placeholder' | 'size'
> & { errorId: string }

interface ComposedSelectProps extends SelectControls {
  defaultValue?: readonly string[]
  disabledValue?: string
  onOpenChange?: ChangeHandler<boolean>
  onValueChange?: ChangeHandler<unknown>
}

const { label, placeholder } = selectControlArgs

const labelOf = (value: string) =>
  selectOptions.find((option) => option.value === value)?.label ?? value

const summarize = (values: readonly string[], placeholder: string) => {
  const [first] = values
  if (!first) return placeholder
  const more = values.length > 1 ? ` (+${values.length - 1} more)` : ''
  return labelOf(first) + more
}

const OptionItems = ({
  disabledValue,
  items,
}: Readonly<{ disabledValue?: string; items: SelectOption[] }>) =>
  items.map((item) => (
    <SelectItem
      disabled={item.value === disabledValue}
      key={item.value}
      value={item.value}
    >
      {item.label}
    </SelectItem>
  ))

const OptionsPopup = ({
  align,
  alignItemWithTrigger,
  disabledValue,
  groups,
  side,
}: Readonly<PopupProps>) => (
  <SelectPopup
    align={align}
    alignItemWithTrigger={alignItemWithTrigger}
    side={side}
  >
    {groups ? (
      selectOptionGroups.map((group, index) => (
        <Fragment key={group.label}>
          {index > 0 ? <SelectSeparator /> : null}
          <SelectGroup>
            <SelectGroupLabel>{group.label}</SelectGroupLabel>
            <OptionItems disabledValue={disabledValue} items={group.items} />
          </SelectGroup>
        </Fragment>
      ))
    ) : (
      <OptionItems disabledValue={disabledValue} items={selectOptions} />
    )}
  </SelectPopup>
)

const OptionsTrigger = ({
  errorId,
  icon,
  invalid,
  label: text,
  multiple,
  placeholder,
  size,
}: Readonly<TriggerProps>) => (
  <SelectTrigger
    aria-describedby={invalid ? errorId : undefined}
    aria-invalid={invalid || undefined}
    aria-label={text ? undefined : label}
    size={size}
  >
    {icon ? <PuzzlePieceIcon aria-hidden="true" /> : null}
    {multiple ? (
      <SelectValue>
        {(value: string[]) => summarize(value, placeholder)}
      </SelectValue>
    ) : (
      <SelectValue placeholder={placeholder} />
    )}
  </SelectTrigger>
)

export const ComposedSelect = ({
  defaultValue,
  disabled,
  label,
  multiple,
  onOpenChange,
  onValueChange,
  open,
  value,
  ...parts
}: Readonly<ComposedSelectProps>) => {
  const errorId = useId()
  const initial = defaultValue
    ? [...defaultValue]
    : value === 'none'
      ? []
      : [value]
  const key = [open, multiple, ...initial].join('-')
  const content = (
    <>
      {label ? <SelectLabel>{label}</SelectLabel> : null}
      <OptionsTrigger
        {...parts}
        errorId={errorId}
        label={label}
        multiple={multiple}
      />
      <OptionsPopup {...parts} />
    </>
  )

  return (
    <>
      {multiple ? (
        <Select
          defaultOpen={open}
          defaultValue={initial}
          disabled={disabled}
          items={selectOptions}
          key={key}
          multiple
          onOpenChange={onOpenChange}
          onValueChange={onValueChange}
        >
          {content}
        </Select>
      ) : (
        <Select
          defaultOpen={open}
          defaultValue={initial[0] ?? null}
          disabled={disabled}
          items={selectOptions}
          key={key}
          onOpenChange={onOpenChange}
          onValueChange={onValueChange}
        >
          {content}
        </Select>
      )}
      {parts.invalid ? (
        <p className="mt-2 text-destructive-foreground text-xs" id={errorId}>
          Choose a framework to continue.
        </p>
      ) : null}
    </>
  )
}

export const renderSelect = ({ defaultOpen, ...args }: SelectStoryArgs) => (
  <ComposedSelect
    {...selectControlArgs}
    {...args}
    open={defaultOpen ?? selectControlArgs.open}
  />
)

export interface SelectButtonStoryArgs {
  defaultValue?: string
  size?: SelectSizeName
}

export const SelectButtonCombobox = ({
  defaultValue,
  size,
}: Readonly<SelectButtonStoryArgs>) => (
  <Combobox
    defaultValue={
      selectOptions.find((option) => option.value === defaultValue) ?? null
    }
    items={selectOptions}
  >
    <ComboboxTrigger aria-label={label} render={<SelectButton size={size} />}>
      <ComboboxValue placeholder={placeholder} />
    </ComboboxTrigger>
    <ComboboxPopup aria-label={label}>
      <div className="border-b p-2">
        <ComboboxInput
          aria-label={`Search ${label.toLowerCase()}`}
          placeholder="Search…"
          showTrigger={false}
          startAddon={<MagnifyingGlassIcon aria-hidden="true" />}
        />
      </div>
      <ComboboxEmpty>No framework found.</ComboboxEmpty>
      <ComboboxList>
        {(item: SelectOption) => (
          <ComboboxItem key={item.value} value={item}>
            {item.label}
          </ComboboxItem>
        )}
      </ComboboxList>
    </ComboboxPopup>
  </Combobox>
)

export const FieldSelect = ({
  name,
  required,
}: Readonly<{ name?: string; required?: boolean }>) => (
  <Field>
    <FieldLabel>{label}</FieldLabel>
    <Select items={selectOptions} name={name} required={required}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectPopup>
        <OptionItems items={selectOptions} />
      </SelectPopup>
    </Select>
    <FieldDescription>The stack the new project starts from.</FieldDescription>
    <FieldError>Choose a framework to create the project.</FieldError>
  </Field>
)

export const ProjectForm = ({
  onSubmit,
}: Readonly<{ onSubmit?: (framework: FormDataEntryValue | null) => void }>) => (
  <Form
    className="flex w-full flex-col items-start gap-4"
    onSubmit={(event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      onSubmit?.(new FormData(event.currentTarget).get('framework'))
    }}
  >
    <FieldSelect name="framework" required />
    <Button type="submit">Create project</Button>
  </Form>
)
