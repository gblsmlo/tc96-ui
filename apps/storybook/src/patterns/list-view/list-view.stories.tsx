import {
  ListGroup,
  ListRow,
  ListRowAction,
  ListRowBody,
  ListRowContent,
  ListRowDescription,
  ListRowField,
  ListRowFooter,
  ListRowHeader,
  ListRowLeading,
  ListRowOpenTrigger,
  ListRowSelect,
  ListRowSkeleton,
  ListRowTitle,
  ListRowTrailing,
  ListView,
  ListViewHeader,
  ListViewHeaderCell,
  ListViewHeaderSelect,
} from '@tc96/patterns'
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
  subcomponents: {
    ListGroup,
    ListRow,
    ListRowAction,
    ListRowBody,
    ListRowContent,
    ListRowDescription,
    ListRowField,
    ListRowFooter,
    ListRowHeader,
    ListRowLeading,
    ListRowOpenTrigger,
    ListRowSelect,
    ListRowSkeleton,
    ListRowTitle,
    ListRowTrailing,
    ListViewHeader,
    ListViewHeaderCell,
    ListViewHeaderSelect,
  },
  tags: ['autodocs'],
  title: 'Patterns/ListView',
})

export const Default = meta.story()
