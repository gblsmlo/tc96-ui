import type { StoryObj } from '@storybook/react-vite'
import { FixedGalleryCanvas } from './gallery-canvas.tsx'
import {
  type GalleryStoryArgs,
  type GalleryStoryMeta,
  galleryMeta,
} from './gallery-meta.tsx'

const meta = {
  ...galleryMeta,
  decorators: [FixedGalleryCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Gallery/States',
} satisfies GalleryStoryMeta

export default meta

type Story = StoryObj<GalleryStoryArgs>

export const Loading: Story = {
  args: { loading: true },
}

export const Empty: Story = {
  args: { empty: true },
}
