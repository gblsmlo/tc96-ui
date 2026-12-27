import type { Meta, StoryObj } from '@storybook/react-native'
import { Text } from './text'
import { TextLeadingColumn, TextWeightColumn, textArgs } from './text-fixtures'

const meta = {
  title: 'Primitives/Text/Variants',
  component: Text,
  args: textArgs,
} satisfies Meta<typeof Text>

export default meta

type Story = StoryObj<typeof meta>

/** For supporting text that reads after the main one. */
export const Muted: Story = { args: { foreground: 'muted' } }

/** For a message about an error or a loss. */
export const Destructive: Story = { args: { foreground: 'destructive' } }

/** For codes, identifiers and figures that line up. */
export const Mono: Story = { args: { family: 'mono' } }

/** For labels, subheadings and key figures. */
export const Weights: Story = {
  render: (args) => <TextWeightColumn {...args} />,
}

/** For text that runs over several lines. */
export const Leadings: Story = {
  render: (args) => <TextLeadingColumn {...args} />,
}

/** For large display text. */
export const TrackingTighter: Story = {
  args: { size: '3xl', tracking: 'tighter' },
}

/** For short uppercase eyebrows. */
export const TrackingWidest: Story = { args: { tracking: 'widest' } }
