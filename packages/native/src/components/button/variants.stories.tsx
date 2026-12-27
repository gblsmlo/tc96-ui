import type { Meta, StoryObj } from '@storybook/react-native'
import { Button } from './button'
import { ButtonVariantColumn, buttonArgs } from './button-fixtures'

const meta = {
  title: 'Primitives/Button/Variants',
  component: Button,
  args: buttonArgs,
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const All: Story = {
  render: (args) => <ButtonVariantColumn {...args} />,
}

/** For an action next to the primary one that should weigh less. */
export const Secondary: Story = { args: { variant: 'secondary' } }

/** For an action that should not compete with the primary one. */
export const Outline: Story = { args: { variant: 'outline' } }

/** For an action that deletes or cannot be undone. */
export const Destructive: Story = { args: { variant: 'destructive' } }

/** For a destructive action that should not dominate the screen. */
export const DestructiveOutline: Story = {
  args: { variant: 'destructive-outline' },
}

/** For an action inside a toolbar or a dense row. */
export const Ghost: Story = { args: { variant: 'ghost' } }

/** For an action that reads as text. */
export const Link: Story = { args: { variant: 'link' } }
