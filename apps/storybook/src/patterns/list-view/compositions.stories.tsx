import { ListView } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  type ListControls,
  listViewArgs,
  listViewArgTypes,
  ListViewCanvas,
  PlaygroundList,
  SingleLineList,
} from './list-view-fixtures'

const meta = preview.type<{ args: ListControls }>().meta({
  args: listViewArgs,
  argTypes: listViewArgTypes,
  component: metaComponent<ListControls>(ListView),
  decorators: [ListViewCanvas],
  render: (args) => <PlaygroundList key={`${args.selectedRow}`} {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/ListView/Compositions',
})

/** For records scanned by name, with the rest on the same line. */
export const SingleLineRows = meta.story({ render: () => <SingleLineList /> })
