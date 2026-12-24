import { Composer } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  ComposedComposer,
  ComposerCanvas,
  type ComposerStoryArgs,
  composerArgs,
} from './composer-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.type<{ args: ComposerStoryArgs }>().meta({
  args: { ...composerArgs, onAction: fn(), onSubmit: fn() },
  component: Composer,
  decorators: [ComposerCanvas],
  render: (args) => <ComposedComposer {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Composer/States',
})

/** The draft cannot be edited or sent. */
export const Disabled = meta.story({
  args: { disabled: true },
})

/** The draft stays selectable, and the user cannot change it. */
export const ReadOnly = meta.story({
  args: {
    defaultText: 'Sent drafts stay selectable.',
    readOnly: true,
  },
})
