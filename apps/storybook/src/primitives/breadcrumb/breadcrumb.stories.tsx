import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@tc96/primitives/breadcrumb'
import { BreadcrumbTrail } from './breadcrumb-fixtures.tsx'

const meta = {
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
} satisfies Meta<typeof Breadcrumb>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
