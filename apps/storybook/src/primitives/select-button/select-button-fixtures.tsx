import { MagnifyingGlassIcon } from '@phosphor-icons/react'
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
import { SelectButton, type SelectButtonProps } from '@tc96/primitives/select'

export type SelectButtonStoryArgs = { selected?: string }

interface SelectButtonOption {
  label: string
  value: string
}

const options: SelectButtonOption[] = [
  { label: 'Next.js', value: 'next' },
  { label: 'Vite', value: 'vite' },
  { label: 'Astro', value: 'astro' },
]

export const selectButtonLabel = 'Framework'

export const selectButtonPlaceholder = 'Select a framework'

export const SelectButtonCanvas: Decorator = (Story) => (
  <div className="w-64 max-w-full">
    <Story />
  </div>
)

export const SelectButtonCombobox = ({
  disabled,
  selected,
  ...props
}: Readonly<SelectButtonProps & SelectButtonStoryArgs>) => (
  <Combobox
    defaultValue={options.find((option) => option.value === selected) ?? null}
    disabled={disabled}
    items={options}
  >
    <ComboboxTrigger
      aria-label={selectButtonLabel}
      render={<SelectButton {...props} />}
    >
      <ComboboxValue placeholder={selectButtonPlaceholder} />
    </ComboboxTrigger>
    <ComboboxPopup aria-label={selectButtonLabel}>
      <div className="border-b p-2">
        <ComboboxInput
          aria-label="Search framework"
          placeholder="Search…"
          showTrigger={false}
          startAddon={<MagnifyingGlassIcon aria-hidden="true" />}
        />
      </div>
      <ComboboxEmpty>No framework found.</ComboboxEmpty>
      <ComboboxList>
        {(item: SelectButtonOption) => (
          <ComboboxItem key={item.value} value={item}>
            {item.label}
          </ComboboxItem>
        )}
      </ComboboxList>
    </ComboboxPopup>
  </Combobox>
)

export const SelectButtonBeforeNeighbour = (
  props: Readonly<SelectButtonProps & SelectButtonStoryArgs>,
) => (
  <div className="flex flex-col items-start gap-3">
    <SelectButtonCombobox {...props} />
    <Button variant="outline">Next</Button>
  </div>
)
