import { Composer } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  ComposedComposer,
  ComposerCanvas,
  type ComposerStoryArgs,
  composerArgs,
  mentionDraft,
} from './composer-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.type<{ args: ComposerStoryArgs }>().meta({
  args: {
    ...composerArgs,
    defaultValue: mentionDraft,
    onAction: fn(),
    onSubmit: fn(),
  },
  component: Composer,
  decorators: [ComposerCanvas],
  render: (args) => <ComposedComposer {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Composer/Variants',
})

/** Shows each mention as a tinted chip with an icon. */
export const TokenChip = meta.story({
  args: { tokenVariant: 'chip' },
})
