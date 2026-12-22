import { PuzzlePieceIcon } from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import {
  Select,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectLabel,
  SelectPopup,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { type ComponentProps, type FormEvent, Fragment } from 'react'

type SelectRootProps = ComponentProps<typeof Select>
type SelectTriggerProps = ComponentProps<typeof SelectTrigger>
type SelectPopupProps = ComponentProps<typeof SelectPopup>

export type SelectStoryArgs = {
  label: string
  placeholder: string
  align?: SelectPopupProps['align']
  alignItemWithTrigger?: boolean
  disabledOption?: string
  hideLabel?: boolean
  icon?: boolean
  side?: SelectPopupProps['side']
  size?: SelectTriggerProps['size']
  onSubmit?: (value: FormDataEntryValue | null) => void
}

type ComposedSelectProps = SelectRootProps & SelectStoryArgs

export const selectSizes = [
  'sm',
  'default',
  'lg',
] as const satisfies ReadonlyArray<NonNullable<SelectTriggerProps['size']>>

interface SelectOption {
  label: string
  value: string
}

const selectOptionGroups = [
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

export const selectArgs = {
  label: 'Framework',
  placeholder: 'Select a framework',
}

export const fieldDescription = 'The stack the new project starts from.'

export const requiredMessage = 'Choose a framework to create the project.'

export const SelectCanvas: Decorator = (Story) => (
  <div className="w-64 max-w-full">
    <Story />
  </div>
)

const labelOf = (value: string) =>
  selectOptions.find((option) => option.value === value)?.label ?? value

const summarize = (values: readonly string[], placeholder: string) => {
  const [first] = values
  if (!first) return placeholder
  const more = values.length > 1 ? ` (+${values.length - 1} more)` : ''
  return labelOf(first) + more
}

const OptionItems = ({
  disabledOption,
  items = selectOptions,
}: Readonly<{ disabledOption?: string; items?: SelectOption[] }>) =>
  items.map((item) => (
    <SelectItem
      disabled={item.label === disabledOption}
      key={item.value}
      value={item.value}
    >
      {item.label}
    </SelectItem>
  ))

export const ComposedSelect = ({
  align,
  alignItemWithTrigger,
  disabledOption,
  hideLabel,
  icon,
  label,
  onSubmit: _onSubmit,
  placeholder,
  side,
  size,
  ...rootProps
}: Readonly<ComposedSelectProps>) => (
  <Select items={selectOptions} {...rootProps}>
    {hideLabel ? null : <SelectLabel>{label}</SelectLabel>}
    <SelectTrigger aria-label={hideLabel ? label : undefined} size={size}>
      {icon ? <PuzzlePieceIcon aria-hidden="true" /> : null}
      {rootProps.multiple ? (
        <SelectValue>
          {(value: string[]) => summarize(value, placeholder)}
        </SelectValue>
      ) : (
        <SelectValue placeholder={placeholder} />
      )}
    </SelectTrigger>
    <SelectPopup
      align={align}
      alignItemWithTrigger={alignItemWithTrigger}
      side={side}
    >
      <OptionItems disabledOption={disabledOption} />
    </SelectPopup>
  </Select>
)

export const GroupedSelect = ({
  label,
  placeholder,
  ...rootProps
}: Readonly<ComposedSelectProps>) => (
  <Select items={selectOptions} {...rootProps}>
    <SelectLabel>{label}</SelectLabel>
    <SelectTrigger>
      <SelectValue placeholder={placeholder} />
    </SelectTrigger>
    <SelectPopup>
      {selectOptionGroups.map((group, index) => (
        <Fragment key={group.label}>
          {index > 0 ? <SelectSeparator /> : null}
          <SelectGroup>
            <SelectGroupLabel>{group.label}</SelectGroupLabel>
            <OptionItems items={group.items} />
          </SelectGroup>
        </Fragment>
      ))}
    </SelectPopup>
  </Select>
)

const FieldControl = ({
  placeholder,
  ...rootProps
}: Readonly<SelectRootProps & { placeholder: string }>) => (
  <Select items={selectOptions} {...rootProps}>
    <SelectTrigger>
      <SelectValue placeholder={placeholder} />
    </SelectTrigger>
    <SelectPopup>
      <OptionItems />
    </SelectPopup>
  </Select>
)

export const FieldSelect = ({
  label,
  onSubmit: _onSubmit,
  ...props
}: Readonly<ComposedSelectProps>) => (
  <Field>
    <FieldLabel>{label}</FieldLabel>
    <FieldControl {...props} />
    <FieldDescription>{fieldDescription}</FieldDescription>
    <FieldError>{requiredMessage}</FieldError>
  </Field>
)

export const InvalidFieldSelect = ({
  label,
  ...props
}: Readonly<ComposedSelectProps>) => (
  <Field invalid>
    <FieldLabel>{label}</FieldLabel>
    <FieldControl {...props} />
    <FieldError match>{requiredMessage}</FieldError>
  </Field>
)

export const SelectInForm = ({
  onSubmit,
  ...props
}: Readonly<ComposedSelectProps>) => (
  <Form
    className="flex w-full flex-col items-start gap-4"
    onSubmit={(event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      onSubmit?.(new FormData(event.currentTarget).get('framework'))
    }}
  >
    <FieldSelect {...props} name="framework" />
    <Button type="submit">Create project</Button>
  </Form>
)

export const SelectWithRoom = (props: Readonly<ComposedSelectProps>) => (
  <div className="py-72">
    <ComposedSelect {...props} />
  </div>
)

export const SelectBeforeNeighbour = (props: Readonly<ComposedSelectProps>) => (
  <div className="flex flex-col items-start gap-3">
    <ComposedSelect {...props} />
    <Button variant="outline">Next</Button>
  </div>
)

export const SelectSizeColumn = (props: Readonly<ComposedSelectProps>) => (
  <div className="flex flex-col gap-3">
    {selectSizes.map((size) => (
      <ComposedSelect
        {...props}
        key={size}
        label={`${props.label} (${size})`}
        size={size}
      />
    ))}
  </div>
)
