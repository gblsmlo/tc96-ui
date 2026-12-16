import type { Meta, StoryObj } from '@storybook/react-vite'
import { Breadcrumb } from '@tc96/primitives/breadcrumb'
import {
  BreadcrumbTrail,
  NarrowBreadcrumbTrail,
} from './breadcrumb-fixtures.tsx'

const meta = {
  title: 'Primitives/Breadcrumb/Layouts',
  component: Breadcrumb,
  tags: ['!autodocs'],
  render: (args) => <BreadcrumbTrail {...args} />,
} satisfies Meta<typeof Breadcrumb>

export default meta

type Story = StoryObj<typeof meta>

/** When the last level is a section the user can open, not the page they are on. */
export const WithoutPage: Story = {
  render: (args) => <BreadcrumbTrail {...args} page="" />,
}

/** When the trail reads as a path, such as folders or a URL. */
export const SlashBetweenLevels: Story = {
  render: (args) => <BreadcrumbTrail {...args} separator="/" />,
}

/** When the middle levels are hidden and the user can open them from a menu. */
export const EllipsisInMenu: Story = {
  render: (args) => <BreadcrumbTrail {...args} collapsed="menu" />,
}

/** When the middle levels are hidden and the user does not need them. */
export const EllipsisWithoutMenu: Story = {
  render: (args) => <BreadcrumbTrail {...args} collapsed="ellipsis" />,
}

/** When the trail sits in a narrow column and wraps onto several lines. */
export const WrappedInNarrowColumn: Story = {
  render: (args) => <NarrowBreadcrumbTrail {...args} />,
}
