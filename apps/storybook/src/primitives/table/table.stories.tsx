import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@tc96/primitives/table'
import preview from '../../../.storybook/preview'
import { ProjectsTable, TableCanvas } from './table-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Table',
  component: Table,
  subcomponents: {
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
  },
  tags: ['autodocs'],
  decorators: [TableCanvas],
  render: (args) => <ProjectsTable {...args} />,
})

export const Default = meta.story()
