import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  AutocompleteSeparator,
  AutocompleteStatus,
  useAutocompleteFilter,
} from '@tc96/primitives/autocomplete'
import { Button } from '@tc96/primitives/button'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@tc96/primitives/field'
import { type ComponentProps, type FormEvent, Fragment, useState } from 'react'

type AutocompleteRootProps = ComponentProps<typeof Autocomplete>
type AutocompleteInputProps = ComponentProps<typeof AutocompleteInput>

export const autocompleteSizeNames = [
  'sm',
  'default',
  'lg',
] as const satisfies ReadonlyArray<NonNullable<AutocompleteInputProps['size']>>

export interface AutocompleteOption {
  label: string
  value: string
}

interface AutocompleteOptionGroup {
  items: AutocompleteOption[]
  value: string
}

export interface ComposedAutocompleteProps {
  align?: ComponentProps<typeof AutocompletePopup>['align']
  autoHighlight?: boolean
  defaultOpen?: boolean
  defaultValue?: string
  disabled?: boolean
  disabledOption?: string
  empty: string
  label: string
  limit?: number
  mode?: AutocompleteRootProps['mode']
  name?: string
  onOpenChange?: AutocompleteRootProps['onOpenChange']
  onSubmit?: (value: FormDataEntryValue | null) => void
  onValueChange?: AutocompleteRootProps['onValueChange']
  placeholder: string
  showClear?: boolean
  showTrigger?: boolean
  side?: ComponentProps<typeof AutocompletePopup>['side']
  size?: AutocompleteInputProps['size']
  startAddon?: boolean
}

export const autocompleteArgs = {
  empty: 'No fruit matches.',
  label: 'Fruit',
  placeholder: 'Search fruits…',
}

export const triggerLabel = 'Show suggestions'

export const clearLabel = 'Clear text'

export const fieldDescription = 'Any fruit, even one not on the list.'

export const moreResultsText = (count: number) =>
  `${count} more, keep typing to narrow the list`

export const autocompleteOptions: AutocompleteOption[] = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Cherry', value: 'cherry' },
  { label: 'Grape', value: 'grape' },
  { label: 'Mango', value: 'mango' },
  { label: 'Orange', value: 'orange' },
  { label: 'Peach', value: 'peach' },
  { label: 'Pear', value: 'pear' },
]

const autocompleteOptionGroups: AutocompleteOptionGroup[] = [
  {
    items: [
      { label: 'Apple', value: 'apple' },
      { label: 'Pear', value: 'pear' },
    ],
    value: 'Pome fruits',
  },
  {
    items: [
      { label: 'Cherry', value: 'cherry' },
      { label: 'Peach', value: 'peach' },
    ],
    value: 'Stone fruits',
  },
  {
    items: [
      { label: 'Banana', value: 'banana' },
      { label: 'Mango', value: 'mango' },
    ],
    value: 'Tropical fruits',
  },
]

export const AutocompleteCanvas: Decorator = (Story) => (
  <div className="w-64 max-w-full">
    <Story />
  </div>
)

const OptionItem = ({
  disabledOption,
  item,
}: Readonly<{ disabledOption?: string; item: AutocompleteOption }>) => (
  <AutocompleteItem disabled={item.label === disabledOption} value={item}>
    {item.label}
  </AutocompleteItem>
)

const OptionsPopup = ({
  align,
  disabledOption,
  empty,
  side,
}: Readonly<
  Pick<ComposedAutocompleteProps, 'align' | 'disabledOption' | 'empty' | 'side'>
>) => (
  <AutocompletePopup align={align} side={side}>
    <AutocompleteEmpty>{empty}</AutocompleteEmpty>
    <AutocompleteList>
      {(item: AutocompleteOption) => (
        <OptionItem
          disabledOption={disabledOption}
          item={item}
          key={item.value}
        />
      )}
    </AutocompleteList>
  </AutocompletePopup>
)

const ComposedInput = ({
  label,
  placeholder,
  showClear,
  showTrigger,
  size,
  startAddon,
  withAriaLabel = true,
}: Readonly<
  Pick<
    ComposedAutocompleteProps,
    | 'label'
    | 'placeholder'
    | 'showClear'
    | 'showTrigger'
    | 'size'
    | 'startAddon'
  > & { withAriaLabel?: boolean }
>) => (
  <AutocompleteInput
    aria-label={withAriaLabel ? label : undefined}
    clearProps={{ 'aria-label': clearLabel }}
    placeholder={placeholder}
    showClear={showClear}
    showTrigger={showTrigger}
    size={size}
    startAddon={
      startAddon ? <MagnifyingGlassIcon aria-hidden="true" /> : undefined
    }
    triggerProps={{ 'aria-label': triggerLabel }}
  />
)

export const ComposedAutocomplete = ({
  align,
  autoHighlight,
  defaultOpen,
  defaultValue,
  disabled,
  disabledOption,
  empty,
  limit,
  mode,
  name,
  onOpenChange,
  onValueChange,
  side,
  ...input
}: Readonly<ComposedAutocompleteProps>) => (
  <Autocomplete
    autoHighlight={autoHighlight}
    defaultOpen={defaultOpen}
    defaultValue={defaultValue}
    disabled={disabled}
    items={autocompleteOptions}
    key={String(defaultOpen)}
    limit={limit}
    mode={mode}
    name={name}
    onOpenChange={onOpenChange}
    onValueChange={onValueChange}
  >
    <ComposedInput {...input} />
    <OptionsPopup
      align={align}
      disabledOption={disabledOption}
      empty={empty}
      side={side}
    />
  </Autocomplete>
)

export const GroupedAutocomplete = ({
  defaultOpen,
  empty,
  label,
  onOpenChange,
  onValueChange,
  placeholder,
}: Readonly<ComposedAutocompleteProps>) => (
  <Autocomplete
    defaultOpen={defaultOpen}
    items={autocompleteOptionGroups}
    key={String(defaultOpen)}
    onOpenChange={onOpenChange}
    onValueChange={onValueChange}
  >
    <AutocompleteInput aria-label={label} placeholder={placeholder} />
    <AutocompletePopup>
      <AutocompleteEmpty>{empty}</AutocompleteEmpty>
      <AutocompleteList>
        {(group: AutocompleteOptionGroup) => (
          <Fragment key={group.value}>
            <AutocompleteGroup items={group.items}>
              <AutocompleteGroupLabel>{group.value}</AutocompleteGroupLabel>
              <AutocompleteCollection>
                {(item: AutocompleteOption) => (
                  <AutocompleteItem key={item.value} value={item}>
                    {item.label}
                  </AutocompleteItem>
                )}
              </AutocompleteCollection>
            </AutocompleteGroup>
            <AutocompleteSeparator />
          </Fragment>
        )}
      </AutocompleteList>
    </AutocompletePopup>
  </Autocomplete>
)

export const LimitedAutocomplete = ({
  defaultOpen,
  empty,
  label,
  limit = 3,
  onOpenChange,
  placeholder,
}: Readonly<ComposedAutocompleteProps>) => {
  const [value, setValue] = useState('')
  const { contains } = useAutocompleteFilter({ sensitivity: 'base' })
  const query = value.trim()
  const matches = query
    ? autocompleteOptions.filter((item) => contains(item.label, query)).length
    : autocompleteOptions.length
  const more = matches - limit

  return (
    <Autocomplete
      defaultOpen={defaultOpen}
      items={autocompleteOptions}
      key={String(defaultOpen)}
      limit={limit}
      onOpenChange={onOpenChange}
      onValueChange={setValue}
      value={value}
    >
      <AutocompleteInput aria-label={label} placeholder={placeholder} />
      <AutocompletePopup>
        <AutocompleteEmpty>{empty}</AutocompleteEmpty>
        <AutocompleteList>
          {(item: AutocompleteOption) => (
            <AutocompleteItem key={item.value} value={item}>
              {item.label}
            </AutocompleteItem>
          )}
        </AutocompleteList>
        <AutocompleteStatus>
          {more > 0 ? moreResultsText(more) : null}
        </AutocompleteStatus>
      </AutocompletePopup>
    </Autocomplete>
  )
}

export const FieldAutocomplete = ({
  disabledOption,
  empty,
  label,
  name,
  onOpenChange,
  onValueChange,
  placeholder,
}: Readonly<ComposedAutocompleteProps>) => (
  <Field>
    <FieldLabel>{label}</FieldLabel>
    <Autocomplete
      items={autocompleteOptions}
      name={name}
      onOpenChange={onOpenChange}
      onValueChange={onValueChange}
    >
      <ComposedInput
        label={label}
        placeholder={placeholder}
        withAriaLabel={false}
      />
      <OptionsPopup disabledOption={disabledOption} empty={empty} />
    </Autocomplete>
    <FieldDescription>{fieldDescription}</FieldDescription>
  </Field>
)

export const InvalidFieldAutocomplete = ({
  empty,
  label,
  placeholder,
}: Readonly<ComposedAutocompleteProps>) => (
  <Field invalid>
    <FieldLabel>{label}</FieldLabel>
    <Autocomplete items={autocompleteOptions}>
      <ComposedInput
        label={label}
        placeholder={placeholder}
        withAriaLabel={false}
      />
      <OptionsPopup empty={empty} />
    </Autocomplete>
    <FieldError match>Type a fruit name.</FieldError>
  </Field>
)

export const AutocompleteInForm = ({
  onSubmit,
  ...props
}: Readonly<ComposedAutocompleteProps>) => (
  <form
    className="flex flex-col items-start gap-4"
    onSubmit={(event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      onSubmit?.(new FormData(event.currentTarget).get('fruit'))
    }}
  >
    <FieldAutocomplete {...props} name="fruit" />
    <Button type="submit">Save</Button>
  </form>
)

export const AutocompleteBeforeNeighbour = (
  props: Readonly<ComposedAutocompleteProps>,
) => (
  <div className="flex flex-col items-start gap-3">
    <ComposedAutocomplete {...props} />
    <Button variant="outline">Next</Button>
  </div>
)

export const AutocompleteSizeColumn = (
  props: Readonly<ComposedAutocompleteProps>,
) => (
  <div className="flex flex-col gap-3">
    {autocompleteSizeNames.map((size) => (
      <ComposedAutocomplete
        {...props}
        key={size}
        label={`${props.label} (${size})`}
        size={size}
      />
    ))}
  </div>
)
