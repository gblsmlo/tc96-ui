import type { StoryObj } from '@storybook/react-vite'
import {
  type GalleryStoryArgs,
  type GalleryStoryMeta,
  galleryMeta,
} from './gallery-meta.tsx'

const meta = {
  ...galleryMeta,
  tags: ['!autodocs'],
  title: 'Patterns/Gallery/Default',
} satisfies GalleryStoryMeta

export default meta

type Story = StoryObj<GalleryStoryArgs>

export const Default: Story = {}
