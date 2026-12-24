import { ListView } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  type ListControls,
  listViewArgs,
  listViewArgTypes,
  ListViewCanvas,
  PlaygroundList,
} from './list-view-fixtures'

const meta = preview.type<{ args: ListControls }>().meta({
  args: listViewArgs,
  argTypes: listViewArgTypes,
  component: metaComponent<ListControls>(ListView),
  decorators: [ListViewCanvas],
  render: (args) => <PlaygroundList key={`${args.selectedRow}`} {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/ListView/Variants',
})

/** For rows without an icon, where the space between them does not tell them apart. */
export const Separated = meta.story({ args: { separated: true } })

/** For the row whose record is marked or open beside the list. */
export const RowSelected = meta.story({ args: { selectedRow: true } })
