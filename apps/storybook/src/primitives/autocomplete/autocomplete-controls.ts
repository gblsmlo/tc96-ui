import type { AutocompleteSizeName } from './autocomplete-variants.ts'

export interface AutocompleteControls {
  disabled: boolean
  empty: string
  invalid: boolean
  label: string
  open: boolean
  placeholder: string
  showClear: boolean
  showTrigger: boolean
  size: AutocompleteSizeName
  startAddon: boolean
}

export const autocompleteControlArgs: AutocompleteControls = {
  disabled: false,
  empty: 'No fruit matches.',
  invalid: false,
  label: 'Fruit',
  open: false,
  placeholder: 'Search fruits…',
  showClear: false,
  showTrigger: false,
  size: 'default',
  startAddon: false,
}
