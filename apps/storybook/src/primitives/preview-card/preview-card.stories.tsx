import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from '@tc96/primitives/preview-card'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedPreviewCard,
  PreviewCardRoom,
  type PreviewCardStoryArgs,
  previewCardArgs,
} from './preview-card-fixtures.tsx'

const meta = preview.type<{ args: PreviewCardStoryArgs }>().meta({
  title: 'Primitives/PreviewCard',
  component: PreviewCard,
  subcomponents: { PreviewCardPopup, PreviewCardTrigger },
  tags: ['autodocs'],
  decorators: [PreviewCardRoom],
  args: { ...previewCardArgs, onOpenChange: fn() },
  render: (args) => <ComposedPreviewCard {...args} />,
})

export const Default = meta.story()
