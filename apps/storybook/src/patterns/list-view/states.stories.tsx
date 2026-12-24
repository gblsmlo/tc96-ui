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
  title: 'Patterns/ListView/States',
})

/** The records are on their way; each row holds the place of one. */
export const Loading = meta.story({ args: { loading: true } })

/** There is no record to open; the message says so. */
export const Empty = meta.story({ args: { empty: true } })
