import type { Meta, StoryObj } from '@storybook/react-vite'
import { Composer } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  ComposedComposer,
  ComposerCanvas,
  type ComposerStoryArgs,
  ControlledComposer,
  CustomControlComposer,
  composerArgs,
  longDraft,
  SuggestionsCanvas,
} from './composer-fixtures'

const meta = {
  args: { ...composerArgs, onAction: fn(), onSubmit: fn() },
  component: Composer,
  decorators: [ComposerCanvas],
  render: (args) => <ComposedComposer {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Composer/Layouts',
} satisfies Meta<ComposerStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

/** Keeps one line with the actions beside the input until the text wraps. */
export const Adaptive: Story = {
  args: { layout: 'adaptive' },
}

/** Uses a plain textarea, so the draft cannot hold tokens or suggestions. */
export const Textarea: Story = {
  args: { input: 'textarea' },
}

/** Places the attach action at the start of the actions row. */
export const AttachOnStart: Story = {
  args: { leading: true },
}

/** Opens the suggestions list above the composer when a trigger is typed. */
export const Suggestions: Story = {
  args: {
    placeholder: 'Type @ to mention, / for actions',
    suggestions: true,
  },
  decorators: [SuggestionsCanvas],
}

/** Adds a reset control that a child reads from the composer context. */
export const ResetOnStart: Story = {
  render: () => <CustomControlComposer />,
}

/** Lets a parent own the draft and show its length under the composer. */
export const CountUnderComposer: Story = {
  render: () => <ControlledComposer />,
}

/** Grows the input until the draft hits the maximum rows, then scrolls. */
export const LongDraft: Story = {
  args: { defaultText: longDraft },
}
