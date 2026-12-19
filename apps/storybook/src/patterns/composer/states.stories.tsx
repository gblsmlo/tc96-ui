import type { Meta, StoryObj } from '@storybook/react-vite'
import { Composer } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  ComposedComposer,
  ComposerCanvas,
  type ComposerStoryArgs,
  composerArgs,
} from './composer-fixtures'

const meta = {
  args: { ...composerArgs, onAction: fn(), onSubmit: fn() },
  component: Composer,
  decorators: [ComposerCanvas],
  render: (args) => <ComposedComposer {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Composer/States',
} satisfies Meta<ComposerStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

/** The draft cannot be edited or sent. */
export const Disabled: Story = {
  args: { disabled: true },
}

/** The draft stays selectable, and the user cannot change it. */
export const ReadOnly: Story = {
  args: {
    defaultText: 'Sent drafts stay selectable.',
    input: 'textarea',
    readOnly: true,
  },
}

/** The user can still type; send stays unavailable. */
export const SubmitDisabled: Story = {
  args: { submitDisabled: true },
}
