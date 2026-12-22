import { PreviewCard } from '@tc96/primitives/preview-card'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedPreviewCard,
  PreviewCardRoom,
  type PreviewCardStoryArgs,
  previewCardArgs,
} from './preview-card-fixtures.tsx'

const meta = preview.type<{ args: PreviewCardStoryArgs }>().meta({
  title: 'Primitives/PreviewCard/States',
  component: PreviewCard,
  tags: ['!autodocs'],
  decorators: [PreviewCardRoom],
  args: { ...previewCardArgs, onOpenChange: fn() },
  render: (args) => <ComposedPreviewCard {...args} />,
})

/** The user reads the card; the link and the page stay usable. */
export const Open = meta.story({
  args: { defaultOpen: true },
})
