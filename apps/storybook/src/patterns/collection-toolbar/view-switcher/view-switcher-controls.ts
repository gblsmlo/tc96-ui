import type { ArgTypes } from '@storybook/react-vite'
import {
  type SwitcherVariantName,
  switcherVariantNames,
} from './view-switcher-variants.ts'

export interface ViewSwitcherControls {
  counts: boolean
  create: boolean
  icon: boolean
  loading: boolean
  options: boolean
  search: boolean
  variant: SwitcherVariantName
}

export const viewSwitcherControlArgs: ViewSwitcherControls = {
  counts: false,
  create: false,
  icon: true,
  loading: false,
  options: false,
  search: false,
  variant: 'default',
}

export const viewSwitcherControlArgTypes: Partial<
  ArgTypes<ViewSwitcherControls>
> = {
  counts: {
    control: 'boolean',
    description:
      'Passes `counts` and `formatCountLabel`: every row shows its count and is named with it; Aguardando retorno has 0, which still shows. The trigger keeps the view name alone.',
  },
  create: {
    control: 'boolean',
    description:
      'Passes `onCreate`, which adds Criar nova view at the end of the popover; it adds a view and selects it.',
  },
  icon: {
    control: 'boolean',
    description:
      'Gives every view an icon name, resolved through `icons`; the trigger shows the icon of the selected view. A favorite keeps its star.',
  },
  loading: {
    control: 'boolean',
    description:
      'Sets `loading` on the Views group: only the selected view stays, followed by skeleton rows. Open the trigger to see them.',
  },
  options: {
    control: 'boolean',
    description:
      'Passes `onAction`: every view gets its options menu with the actions its group lists in the schema (duplicate and delete); delete is left out of the schema while one view is left.',
  },
  search: {
    control: 'boolean',
    description:
      'Keeps `search` in the schema: the search field at the top of the popover filters the views by what is typed.',
  },
  variant: {
    control: 'select',
    description: 'The `variant` of the trigger.',
    options: switcherVariantNames,
  },
}
