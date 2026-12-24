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
  args: { ...galleryArgs, loading: true },
  component: metaComponent<GalleryStoryArgs>(GalleryView),
  decorators: [FixedGalleryCanvas],
  render: (args) => <ComposedGallery {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Gallery/Sizes',
})

export const SkeletonCompact = meta.story({ args: { density: 'compact' } })
