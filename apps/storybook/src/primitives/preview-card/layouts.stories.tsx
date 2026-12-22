import { PreviewCard } from '@tc96/primitives/preview-card'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedPreviewCard,
  PreviewCardRoom,
  type PreviewCardStoryArgs,
  previewCardArgs,
  AnchoredPreviewCard,
  ButtonTriggerPreviewCard,
  InTextPreviewCard,
  SharedPreviewCard,
} from './preview-card-fixtures.tsx'

const meta = preview.type<{ args: PreviewCardStoryArgs }>().meta({
  title: 'Primitives/PreviewCard/Layouts',
  component: PreviewCard,
  tags: ['!autodocs'],
  decorators: [PreviewCardRoom],
  args: { ...previewCardArgs, onOpenChange: fn() },
  render: (args) => <ComposedPreviewCard {...args} />,
})

/** When the preview is about a person or a team. */
export const WithAvatar = meta.story({
  args: { defaultOpen: true, avatar: true },
})

/** When the title alone answers what the link leads to. */
export const WithoutDescription = meta.story({
  args: { defaultOpen: true, description: '' },
})

/** When the card should read from the same start edge as its link. */
export const AlignedToStart = meta.story({
  args: { defaultOpen: true, align: 'start' },
})

/** When the link sits near the end edge and the card should grow inwards. */
export const AlignedToEnd = meta.story({
  args: { defaultOpen: true, align: 'end' },
})

/** When the link has something under it that the card must not cover. */
export const PopupOnTop = meta.story({
  args: { defaultOpen: true, side: 'top' },
})

/** When the card should line up with something wider than its link. */
export const AnchoredToAnotherElement = meta.story({
  args: { defaultOpen: true },
  render: (args) => <AnchoredPreviewCard {...args} />,
})

/** When the element that previews runs an action instead of navigating. */
export const ButtonAsTrigger = meta.story({
  render: (args) => <ButtonTriggerPreviewCard {...args} />,
})

/** For a link in the middle of a sentence. */
export const InText = meta.story({
  render: (args) => <InTextPreviewCard {...args} />,
})

/** When several links share one card that moves between them. */
export const SharedPopup = meta.story({
  render: (args) => <SharedPreviewCard {...args} />,
})
