import type { StoryObj } from '@storybook/react-vite'
import {
  type GalleryStoryArgs,
  type GalleryStoryMeta,
  galleryMeta,
  gallerySubcomponents,
} from './gallery-meta.tsx'

const meta = {
  ...galleryMeta,
  subcomponents: gallerySubcomponents,
  title: 'Patterns/Gallery',
} satisfies GalleryStoryMeta

export default meta

type Story = StoryObj<GalleryStoryArgs>

export const Default: Story = {
  tags: ['!dev', '!test'],
}
