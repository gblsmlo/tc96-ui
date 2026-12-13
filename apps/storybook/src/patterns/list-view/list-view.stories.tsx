import type { Meta, StoryObj } from '@storybook/react-vite'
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
import { metaComponent } from '../../test-utils/meta-component'
import { ListCanvas } from './list-view-canvas.tsx'
import { type ListControls, listControlArgs } from './list-view-controls.ts'
import { PlaygroundList } from './list-view-playground.tsx'

const meta = {
  args: {
    ...listControlArgs,
    description: false,
    leading: false,
    selection: 'checkbox',
    emptyGroupLabel: 'Nenhuma tarefa neste grupo.',
    emptyMessage: 'Nenhuma tarefa para exibir.',
  },
  component: metaComponent(ListView),
  decorators: [ListCanvas],
  render: (args) => <PlaygroundList {...args} />,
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
  title: 'Patterns/ListView',
} satisfies Meta<ListControls>

export default meta

type Story = StoryObj<ListControls>

export const Default: Story = {
  tags: ['!dev', '!test'],
}
