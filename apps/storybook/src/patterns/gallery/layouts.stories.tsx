import { GalleryView } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  ComposedGallery,
  DocumentsGallery,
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
  title: 'Patterns/Gallery/Layouts',
})

/** For records known by their name alone. */
export const TitleOnlyCards = meta.story({
  args: { action: false, descriptionLines: 0, eyebrow: false, footer: false },
})

/** For records of one category, where the line above the title repeats itself. */
export const WithoutEyebrow = meta.story({ args: { eyebrow: false } })

/** For records with no action of their own. */
export const WithoutAction = meta.story({ args: { action: false } })

/** For records whose title says enough. */
export const WithoutDescription = meta.story({ args: { descriptionLines: 0 } })

/** For records with no date or owner to show. */
export const WithoutFooter = meta.story({ args: { footer: false } })

/** For more records than one page holds. */
export const PagerBelow = meta.story({ render: () => <DocumentsGallery /> })
