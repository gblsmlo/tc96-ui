import type { Meta, StoryObj } from '@storybook/react-vite'
import { Composer } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  ComposedComposer,
  ComposerCanvas,
  type ComposerStoryArgs,
  composerArgs,
  mentionDraft,
} from './composer-fixtures'

const meta = {
  args: { ...composerArgs, onAction: fn(), onSubmit: fn() },
  component: Composer,
  decorators: [ComposerCanvas],
  render: (args) => <ComposedComposer {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Composer/Variants',
} satisfies Meta<ComposerStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

/** Shows each mention as a tinted chip with an icon. */
export const ChipToken: Story = {
  args: { defaultValue: mentionDraft, tokenVariant: 'chip' },
}
