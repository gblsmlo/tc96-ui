import { GalleryView } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  ComposedGallery,
  GalleryCanvas,
  type GalleryStoryArgs,
  galleryArgs,
} from './gallery-fixtures'

const meta = preview.type<{ args: GalleryStoryArgs }>().meta({
  args: galleryArgs,
  component: metaComponent<GalleryStoryArgs>(GalleryView),
  decorators: [GalleryCanvas],
  render: (args) => <ComposedGallery {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Gallery/Layouts',
})

/** For short cards on a page that takes the full width. */
export const FourColumns = meta.story({ args: { columns: 4 } })
