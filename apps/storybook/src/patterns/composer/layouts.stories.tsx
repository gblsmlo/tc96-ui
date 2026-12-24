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
  title: 'Patterns/Composer/Layouts',
})

/** For a short message in little height; the actions go under the input once the text wraps. */
export const ActionsBesideInput = meta.story({
  args: { layout: 'adaptive' },
})
