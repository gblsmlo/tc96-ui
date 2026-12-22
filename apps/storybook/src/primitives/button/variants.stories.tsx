import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { expect, fn } from 'storybook/test'
import { ButtonVariantRow, buttonArgs } from './button-fixtures.tsx'

const meta = {
  title: 'Primitives/Button/Variants',
  component: Button,
  tags: ['!autodocs'],
  args: { ...buttonArgs, onClick: fn() },
  argTypes: { render: { control: false } },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const All: Story = {
  tags: ['!test', '!manifest'],
  render: (args) => <ButtonVariantRow {...args} />,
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

/** For an action that reads as text inside a sentence. */
export const Link: Story = {
  args: { variant: 'link' },
  play: async ({ canvas }) => {
    const style = getComputedStyle(canvas.getByRole('button', { name: 'Save' }))
    await expect(style.paddingInlineStart).toBe('0px')
    await expect(style.paddingInlineEnd).toBe('0px')
  },
}
