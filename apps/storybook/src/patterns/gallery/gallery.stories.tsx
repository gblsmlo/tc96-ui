import { GalleryRowSkeleton, GalleryView } from '@tc96/patterns'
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
  subcomponents: { GalleryRowSkeleton },
  tags: ['autodocs'],
  title: 'Patterns/Gallery',
})

export const Default = meta.story()
