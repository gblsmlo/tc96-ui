import type { Meta } from '@storybook/react-vite'
import { GalleryRowSkeleton, GalleryView } from '@tc96/patterns'
import { fn } from 'storybook/test'
import { metaComponent } from '../../test-utils/meta-component'
import type { DocumentActions } from '../collection/fixtures/document-renderers'
import { GalleryCanvas } from './gallery-canvas.tsx'
import {
  type GalleryControls,
  galleryControlArgs,
  galleryControlArgTypes,
} from './gallery-controls.ts'
import { ComposedGallery } from './gallery-layouts.tsx'

export type GalleryStoryArgs = GalleryControls & DocumentActions

export type GalleryStoryMeta = Meta<GalleryStoryArgs>

export const gallerySubcomponents = { GalleryRowSkeleton }

export const galleryMeta = {
  args: {
    ...galleryControlArgs,
    onArchive: fn(),
    onOpen: fn(),
    onTogglePin: fn(),
  },
  argTypes: galleryControlArgTypes,
  component: metaComponent(GalleryView),
  decorators: [GalleryCanvas],
  parameters: { controls: { exclude: ['empty', 'loading'] } },
  render: ({
    onArchive,
    onOpen,
    onTogglePin,
    ...controls
  }: GalleryStoryArgs) => <ComposedGallery {...controls} />,
} satisfies GalleryStoryMeta
