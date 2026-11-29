import type { ArgTypes } from '@storybook/react-vite'
import type {
  RecordGroupActionsAlign,
  RecordGroupVariant,
} from '@tc96/ui/patterns'

export const recordGroupVariants: readonly RecordGroupVariant[] = [
  'plain',
  'card',
  'inset',
]

export const recordGroupActionsAligns: readonly RecordGroupActionsAlign[] = [
  'between',
  'start',
]

export const recordGroupChevrons = ['start', 'end'] as const

export interface RecordGroupControls {
  actions: boolean
  actionsAlign: RecordGroupActionsAlign
  chevron: (typeof recordGroupChevrons)[number]
  collapsible: boolean
  count: boolean
  defaultOpen: boolean
  empty: boolean
  error: boolean
  filter: boolean
  footer: boolean
  leading: boolean
  loading: boolean
  title: string
  variant: RecordGroupVariant
  viewAll: boolean
}

export const recordGroupControlArgs: RecordGroupControls = {
  actions: true,
  actionsAlign: 'between',
  chevron: 'start',
  collapsible: true,
  count: false,
  defaultOpen: true,
  empty: false,
  error: false,
  filter: false,
  footer: true,
  leading: true,
  loading: false,
  title: 'Details',
  variant: 'plain',
  viewAll: false,
}

export const recordGroupControlArgTypes: Partial<
  ArgTypes<RecordGroupControls>
> = {
  actions: {
    control: 'boolean',
    description:
      'Passes `add` ("Add property"), the `+` at the end of the header, outside the trigger.',
  },
  actionsAlign: {
    control: 'inline-radio',
    description: 'The `actionsAlign` of `RecordGroup`.',
    options: recordGroupActionsAligns,
  },
  chevron: {
    control: 'inline-radio',
    description: 'The `chevron` of `RecordGroup`.',
    options: recordGroupChevrons,
  },
  collapsible: {
    control: 'boolean',
    description: 'The `collapsible` of `RecordGroup`.',
  },
  count: {
    control: 'boolean',
    description: 'Passes `count` (4), shown after the title.',
  },
  defaultOpen: {
    control: 'boolean',
    description:
      'The `defaultOpen` of `RecordGroup`; the group remounts when it changes.',
  },
  empty: {
    control: 'boolean',
    description:
      'Sets `empty` with `emptyLabel` ("No properties yet") and drops the rows; the group starts closed.',
  },
  error: {
    control: 'boolean',
    description:
      'Passes `error`: an alert at the top of the body that wins over `empty`.',
  },
  filter: {
    control: 'boolean',
    description:
      'Passes `filter`: the `ViewSettings` popover with a Type field and a sort.',
  },
  footer: {
    control: 'boolean',
    description: 'Passes a ghost `Button` ("View history") in `footer`.',
  },
  leading: {
    control: 'boolean',
    description: 'Gives every `RecordGroupRow` an icon in `leading`.',
  },
  loading: {
    control: 'boolean',
    description:
      'Sets `loading`: every row keeps its label and shows a skeleton in place of its value, the hidden status is named "Loading the details" and `footer` hides.',
  },
  title: {
    control: 'text',
    description: 'Text of `title`, the `h2` that names the region.',
  },
  variant: {
    control: 'inline-radio',
    description: 'The `variant` of `RecordGroup`.',
    options: recordGroupVariants,
  },
  viewAll: {
    control: 'boolean',
    description: 'Passes `viewAll` ("View all"), before the filter.',
  },
}
