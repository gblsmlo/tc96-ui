import {
  Collection,
  CollectionSearchField,
  FilterCheckboxSubmenu,
  FilterRadioSubmenu,
  SortRadioSubmenu,
} from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import { CollectionCanvas } from './collection-fixtures'
import {
  EntriesCollection,
  type EntriesCollectionProps,
} from './fixtures/entries'

const meta = preview.type<{ args: EntriesCollectionProps }>().meta({
  args: {
    empty: false,
    error: false,
    filtered: false,
    layout: 'datatable',
    pending: false,
  },
  argTypes: {
    empty: { control: 'boolean', description: 'Passes no `records`.' },
    error: { control: 'boolean' },
    filtered: { control: 'boolean' },
    layout: {
      control: 'select',
      description: 'The `layout` of the state.',
      options: [
        'datatable',
        'datagrid',
        'list',
        'gallery',
        'kanban',
        'calendar',
      ],
    },
    pending: { control: 'boolean' },
  },
  component: metaComponent<EntriesCollectionProps>(Collection),
  decorators: [CollectionCanvas],
  parameters: { layout: 'padded' },
  render: (args) => <EntriesCollection key={args.layout} {...args} />,
  subcomponents: {
    CollectionSearchField,
    FilterCheckboxSubmenu,
    FilterRadioSubmenu,
    SortRadioSubmenu,
  },
  tags: ['autodocs'],
  title: 'Patterns/Collection',
})

export const Default = meta.story()
