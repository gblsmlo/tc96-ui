import { CaretUpDownIcon, MagnifyingGlassIcon } from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
} from '@tc96/primitives/combobox'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@tc96/primitives/field'
import { type ComponentProps, type FormEvent, Fragment } from 'react'

type ComboboxRootProps = ComponentProps<typeof Combobox>
type ComboboxInputProps = ComponentProps<typeof ComboboxInput>
type ComboboxPopupProps = ComponentProps<typeof ComboboxPopup>

export type ComboboxStoryArgs = {
  empty: string
  label: string
  placeholder: string
  align?: ComboboxPopupProps['align']
  disabledOption?: string
  showClear?: boolean
  showTrigger?: boolean
  side?: ComboboxPopupProps['side']
  size?: ComboboxInputProps['size']
  startAddon?: boolean
  onSubmit?: (value: FormDataEntryValue | null) => void
}

type ComposedComboboxProps = ComboboxRootProps & ComboboxStoryArgs

export const comboboxSizes = [
  'sm',
  'default',
  'lg',
] as const satisfies ReadonlyArray<NonNullable<ComboboxInputProps['size']>>

interface ComboboxOption {
  label: string
  value: string
}

interface ComboboxOptionGroup {
  items: ComboboxOption[]
  value: string
}

const apple = { label: 'Apple', value: 'apple' }
const banana = { label: 'Banana', value: 'banana' }
const cherry = { label: 'Cherry', value: 'cherry' }
const grape = { label: 'Grape', value: 'grape' }
export const mango = { label: 'Mango', value: 'mango' }
const orange = { label: 'Orange', value: 'orange' }
export const peach = { label: 'Peach', value: 'peach' }
const pear = { label: 'Pear', value: 'pear' }

export const appleAndMango = [apple, mango]

const comboboxOptions: ComboboxOption[] = [
  apple,
  banana,
  cherry,
  grape,
  mango,
  orange,
  peach,
  pear,
]

const comboboxOptionGroups: ComboboxOptionGroup[] = [
  { items: [apple, pear], value: 'Pome fruits' },
  { items: [cherry, peach], value: 'Stone fruits' },
  { items: [banana, mango], value: 'Tropical fruits' },
]

export const comboboxArgs = {
  empty: 'No fruit matches.',
  label: 'Fruit',
  placeholder: 'Select a fruit…',
}

export const triggerLabel = 'Show options'

export const clearLabel = 'Clear selection'

export const searchLabel = 'Search fruit'

export const fieldDescription = 'Pick the fruit of the week.'

export const invalidMessage = 'Choose a fruit from the list.'

export const ComboboxCanvas: Decorator = (Story) => (
  <div className="w-64 max-w-full">
    <Story />
  </div>
)

const OptionsPopup = ({
  align,
  disabledOption,
  empty,
  side,
}: Readonly<
  Pick<ComboboxStoryArgs, 'align' | 'disabledOption' | 'empty' | 'side'>
>) => (
  <ComboboxPopup align={align} side={side}>
    <ComboboxEmpty>{empty}</ComboboxEmpty>
    <ComboboxList>
      {(item: ComboboxOption) => (
        <ComboboxItem
          disabled={item.label === disabledOption}
          key={item.value}
          value={item}
        >
          {item.label}
        </ComboboxItem>
      )}
    </ComboboxList>
  </ComboboxPopup>
)

export const ComposedCombobox = ({
  align,
  disabledOption,
  empty,
  label,
  onSubmit: _onSubmit,
  placeholder,
  showClear,
  showTrigger,
  side,
  size,
  startAddon,
  ...rootProps
}: Readonly<ComposedComboboxProps>) => (
  <Combobox items={comboboxOptions} {...rootProps}>
    <ComboboxInput
      aria-label={label}
      placeholder={placeholder}
      showClear={showClear}
      showTrigger={showTrigger}
      size={size}
      startAddon={
        startAddon ? <MagnifyingGlassIcon aria-hidden="true" /> : undefined
      }
    />
    <OptionsPopup
      align={align}
      disabledOption={disabledOption}
      empty={empty}
      side={side}
    />
  </Combobox>
)

export const ChipsCombobox = ({
  empty,
  label,
  onSubmit: _onSubmit,
  placeholder,
  size,
  ...rootProps
}: Readonly<ComposedComboboxProps>) => (
  <Combobox
    items={comboboxOptions}
    {...(rootProps as ComponentProps<typeof Combobox<ComboboxOption, true>>)}
    multiple
  >
    <ComboboxChips>
      <ComboboxValue>
        {(value: ComboboxOption[]) => (
          <>
            {value.map((item) => (
              <ComboboxChip
                key={item.value}
                removeProps={{ 'aria-label': `Remove ${item.label}` }}
              >
                {item.label}
              </ComboboxChip>
            ))}
            <ComboboxChipsInput
              aria-label={label}
              placeholder={value.length > 0 ? undefined : placeholder}
              size={size}
            />
          </>
        )}
      </ComboboxValue>
    </ComboboxChips>
    <OptionsPopup empty={empty} />
  </Combobox>
)

export const GroupedCombobox = ({
  empty,
  label,
  placeholder,
  ...rootProps
}: Readonly<ComposedComboboxProps>) => (
  <Combobox {...rootProps} items={comboboxOptionGroups}>
    <ComboboxInput aria-label={label} placeholder={placeholder} />
    <ComboboxPopup>
      <ComboboxEmpty>{empty}</ComboboxEmpty>
      <ComboboxList>
        {(group: ComboboxOptionGroup) => (
          <Fragment key={group.value}>
            <ComboboxGroup items={group.items}>
              <ComboboxGroupLabel>{group.value}</ComboboxGroupLabel>
              <ComboboxCollection>
                {(item: ComboboxOption) => (
                  <ComboboxItem key={item.value} value={item}>
                    {item.label}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
            <ComboboxSeparator />
          </Fragment>
        )}
      </ComboboxList>
    </ComboboxPopup>
  </Combobox>
)

export const SearchInPopupCombobox = ({
  empty,
  label,
  placeholder,
  ...rootProps
}: Readonly<ComposedComboboxProps>) => (
  <Combobox items={comboboxOptions} {...rootProps}>
    <ComboboxTrigger
      aria-label={label}
      render={<Button className="w-full justify-between" variant="outline" />}
    >
      <ComboboxValue placeholder={placeholder} />
      <CaretUpDownIcon aria-hidden="true" />
    </ComboboxTrigger>
    <ComboboxPopup aria-label={label}>
      <div className="border-b p-2">
        <ComboboxInput
          aria-label={searchLabel}
          placeholder="Search…"
          showTrigger={false}
          startAddon={<MagnifyingGlassIcon aria-hidden="true" />}
        />
      </div>
      <ComboboxEmpty>{empty}</ComboboxEmpty>
      <ComboboxList>
        {(item: ComboboxOption) => (
          <ComboboxItem key={item.value} value={item}>
            {item.label}
          </ComboboxItem>
        )}
      </ComboboxList>
    </ComboboxPopup>
  </Combobox>
)

export const FieldCombobox = ({
  empty,
  label,
  onSubmit: _onSubmit,
  placeholder,
  ...rootProps
}: Readonly<ComposedComboboxProps>) => (
  <Field>
    <FieldLabel>{label}</FieldLabel>
    <Combobox items={comboboxOptions} {...rootProps}>
      <ComboboxInput placeholder={placeholder} />
      <OptionsPopup empty={empty} />
    </Combobox>
    <FieldDescription>{fieldDescription}</FieldDescription>
  </Field>
)

export const InvalidFieldCombobox = ({
  empty,
  label,
  placeholder,
  ...rootProps
}: Readonly<ComposedComboboxProps>) => (
  <Field invalid>
    <FieldLabel>{label}</FieldLabel>
    <Combobox items={comboboxOptions} {...rootProps}>
      <ComboboxInput placeholder={placeholder} />
      <OptionsPopup empty={empty} />
    </Combobox>
    <FieldError match>{invalidMessage}</FieldError>
  </Field>
)

export const ComboboxInForm = ({
  onSubmit,
  ...props
}: Readonly<ComposedComboboxProps>) => (
  <form
    className="flex flex-col items-start gap-4"
    onSubmit={(event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      onSubmit?.(new FormData(event.currentTarget).get('fruit'))
    }}
  >
    <FieldCombobox {...props} name="fruit" />
    <Button type="submit">Save</Button>
  </form>
)

export const ComboboxWithRoom = (props: Readonly<ComposedComboboxProps>) => (
  <div className="pb-96">
    <ComposedCombobox {...props} />
  </div>
)

export const ComboboxBeforeNeighbour = (
  props: Readonly<ComposedComboboxProps>,
) => (
  <div className="flex flex-col items-start gap-3">
    <ComposedCombobox {...props} />
    <Button variant="outline">Next</Button>
  </div>
)

export const ComboboxSizeColumn = (props: Readonly<ComposedComboboxProps>) => (
  <div className="flex flex-col gap-3">
    {comboboxSizes.map((size) => (
      <ComposedCombobox
        {...props}
        key={size}
        label={`${props.label} (${size})`}
        size={size}
      />
    ))}
  </div>
)
