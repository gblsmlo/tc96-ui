import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@tc96/primitives/breadcrumb'
import preview from '../../../.storybook/preview'
import { BreadcrumbTrail } from './breadcrumb-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Breadcrumb',
  component: Breadcrumb,
  subcomponents: {
    BreadcrumbEllipsis,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
  },
  tags: ['autodocs'],
  render: (args) => <BreadcrumbTrail {...args} />,
})

export const Default = meta.story()
