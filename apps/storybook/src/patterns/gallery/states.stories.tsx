import { GalleryView } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  ComposedGallery,
  FixedGalleryCanvas,
  type GalleryStoryArgs,
  galleryArgs,
} from './gallery-fixtures'

const meta = preview.type<{ args: GalleryStoryArgs }>().meta({
  args: galleryArgs,
  component: metaComponent<GalleryStoryArgs>(GalleryView),
  decorators: [FixedGalleryCanvas],
  render: (args) => <ComposedGallery {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Gallery/States',
})

/** The records are on their way; the user waits on cards of the same shape. */
export const Loading = meta.story({ args: { loading: true } })

/** There is no record to open; the message says so. */
export const Empty = meta.story({ args: { empty: true } })
