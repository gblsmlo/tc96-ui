import type { StoryObj } from '@storybook/react-vite'
import { FixedGalleryCanvas } from './gallery-canvas.tsx'
import { galleryControlArgs } from './gallery-controls.ts'
import { ComposedGallery } from './gallery-layouts.tsx'
import {
  type GalleryStoryArgs,
  type GalleryStoryMeta,
  galleryMeta,
} from './gallery-meta.tsx'

const meta = {
  ...galleryMeta,
  decorators: [FixedGalleryCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Gallery/Layouts',
} satisfies GalleryStoryMeta

export default meta

type Story = StoryObj<GalleryStoryArgs>

export const TitleOnlyCards: Story = {
  render: () => (
    <ComposedGallery
      {...galleryControlArgs}
      action={false}
      descriptionLines={0}
      eyebrow={false}
      footer={false}
    />
  ),
}

export const WithoutEyebrow: Story = {
  render: () => <ComposedGallery {...galleryControlArgs} eyebrow={false} />,
}

export const WithoutAction: Story = {
  render: () => <ComposedGallery {...galleryControlArgs} action={false} />,
}

export const WithoutDescription: Story = {
  render: () => (
    <ComposedGallery {...galleryControlArgs} descriptionLines={0} />
  ),
}

export const WithoutFooter: Story = {
  render: () => <ComposedGallery {...galleryControlArgs} footer={false} />,
}
