import {
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerItem,
  ComposerList,
  ComposerPopup,
  ComposerStatus,
  ComposerSubmit,
  ComposerToken,
} from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedComposer,
  ComposerCanvas,
  type ComposerStoryArgs,
  composerArgs,
} from './composer-fixtures'

const meta = preview.type<{ args: ComposerStoryArgs }>().meta({
  args: { ...composerArgs, onAction: fn(), onSubmit: fn() },
  component: Composer,
  decorators: [ComposerCanvas],
  render: (args) => <ComposedComposer {...args} />,
  subcomponents: {
    ComposerActionGroup,
    ComposerActions,
    ComposerInput,
    ComposerItem,
    ComposerList,
    ComposerPopup,
    ComposerStatus,
    ComposerSubmit,
    ComposerToken,
  },
  tags: ['autodocs'],
  title: 'Patterns/Composer',
})

export const Default = meta.story()
