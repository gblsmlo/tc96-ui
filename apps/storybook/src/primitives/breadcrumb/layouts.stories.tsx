import { Breadcrumb } from '@tc96/primitives/breadcrumb'
import preview from '../../../.storybook/preview'
import {
  BreadcrumbTrail,
  NarrowBreadcrumbTrail,
} from './breadcrumb-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Breadcrumb/Layouts',
  component: Breadcrumb,
  tags: ['!autodocs'],
  render: (args) => <BreadcrumbTrail {...args} />,
})

/** When the last level is a section the user can open, not the page they are on. */
export const WithoutPage = meta.story({
  render: (args) => <BreadcrumbTrail {...args} page="" />,
})

/** When the trail reads as a path, such as folders or a URL. */
export const SlashBetweenLevels = meta.story({
  render: (args) => <BreadcrumbTrail {...args} separator="/" />,
})

/** When the middle levels are hidden and the user can open them from a menu. */
export const EllipsisInMenu = meta.story({
  render: (args) => <BreadcrumbTrail {...args} collapsed="menu" />,
})

/** When the middle levels are hidden and the user does not need them. */
export const EllipsisWithoutMenu = meta.story({
  render: (args) => <BreadcrumbTrail {...args} collapsed="ellipsis" />,
})

/** When the trail sits in a narrow column and wraps onto several lines. */
export const WrappedInNarrowColumn = meta.story({
  render: (args) => <NarrowBreadcrumbTrail {...args} />,
})
