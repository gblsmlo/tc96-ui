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
  title: 'Patterns/ListView/Sizes',
})

export const Compact = meta.story({ args: { density: 'compact' } })

export const Comfortable = meta.story({ args: { density: 'comfortable' } })
