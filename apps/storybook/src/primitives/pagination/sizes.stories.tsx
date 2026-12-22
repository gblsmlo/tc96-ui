import {
  Pagination,
  type PaginationLinkProps,
} from '@tc96/primitives/pagination'
import preview from '../../../.storybook/preview'
import { Pages } from './pagination-fixtures.tsx'

type LinkArgs = { linkSize?: PaginationLinkProps['size'] }

const meta = preview.type<{ args: LinkArgs }>().meta({
  title: 'Primitives/Pagination/Sizes',
  component: Pagination,
  tags: ['!autodocs'],
  render: (args) => <Pages {...args} />,
})

export const LinkDefault = meta.story({ args: { linkSize: 'default' } })

export const LinkSmall = meta.story({ args: { linkSize: 'sm' } })

export const LinkLarge = meta.story({ args: { linkSize: 'lg' } })

export const LinkExtraLarge = meta.story({ args: { linkSize: 'xl' } })

export const LinkIconSmall = meta.story({ args: { linkSize: 'icon-sm' } })

export const LinkIconLarge = meta.story({ args: { linkSize: 'icon-lg' } })

export const LinkIconExtraLarge = meta.story({ args: { linkSize: 'icon-xl' } })
