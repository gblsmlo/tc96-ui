import type { Meta, StoryObj } from '@storybook/react-vite'
import { CheckboxCard, type CheckboxCardProps } from '@tc96/patterns'
import { expect, fireEvent, fn, waitFor } from 'storybook/test'
import {
  CheckboxCardCanvas,
  checkboxCardArgs,
  StackedCards,
} from './checkbox-card-fixtures'

type CheckboxCardStoryArgs = CheckboxCardProps & {
  onValueChange?: (value: string[]) => void
}

const meta = {
  args: { ...checkboxCardArgs, onCheckedChange: fn() },
  component: CheckboxCard,
  decorators: [CheckboxCardCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/CheckboxCard/Behaviors',
} satisfies Meta<CheckboxCardStoryArgs>

export default meta

type Story = StoryObj<CheckboxCardStoryArgs>

export const ClickingTheCardTogglesTheCheckbox: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Label text' })
    await expect(checkbox).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(
      canvas.getByText('Describe what checking the box does.'),
    )
    await waitFor(() =>
      expect(checkbox).toHaveAttribute('aria-checked', 'true'),
    )
    await expect(checkbox).toHaveAttribute('aria-checked', 'true')
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(
      true,
      expect.anything(),
    )
    await userEvent.click(canvas.getByText('Label text'))
    await waitFor(() =>
      expect(checkbox).toHaveAttribute('aria-checked', 'false'),
    )
    await expect(checkbox).toHaveAttribute('aria-checked', 'false')
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(2)
  },
}

export const SpaceTogglesTheFocusedCheckbox: Story = {
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Label text' })
    await userEvent.tab()
    await expect(checkbox).toHaveFocus()
    await userEvent.keyboard(' ')
    await waitFor(() =>
      expect(checkbox).toHaveAttribute('aria-checked', 'true'),
    )
    await expect(checkbox).toHaveAttribute('aria-checked', 'true')
  },
}

export const TitleNamesTheCheckboxAndDescriptionDescribesIt: Story = {
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Label text' })
    await expect(checkbox).toHaveAccessibleDescription(
      'Describe what checking the box does.',
    )
  },
}

export const WithoutDescriptionTheCheckboxHasNoDescription: Story = {
  args: { description: undefined },
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Label text' })
    await expect(checkbox).not.toHaveAttribute('aria-describedby')
  },
}

export const DisabledIgnoresClicks: Story = {
  args: { disabled: true },
  play: async ({ args, canvas }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Label text' })
    await expect(checkbox).toHaveAttribute('aria-disabled', 'true')
    fireEvent.click(checkbox)
    await expect(checkbox).toHaveAttribute('aria-checked', 'false')
    await expect(args.onCheckedChange).not.toHaveBeenCalled()
  },
}

export const GroupTogglesEachCard: Story = {
  args: { onValueChange: fn() },
  render: (args) => <StackedCards onValueChange={args.onValueChange} />,
  play: async ({ args, canvas, userEvent }) => {
    const email = canvas.getByRole('checkbox', { name: 'Email' })
    const push = canvas.getByRole('checkbox', { name: 'Push' })
    await expect(email).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(canvas.getByText('A notification on the mobile app'))
    await waitFor(() => expect(push).toHaveAttribute('aria-checked', 'true'))
    await expect(push).toHaveAttribute('aria-checked', 'true')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['email', 'push'],
      expect.anything(),
    )
    await userEvent.click(canvas.getByText('A message to your inbox'))
    await waitFor(() => expect(email).toHaveAttribute('aria-checked', 'false'))
    await expect(email).toHaveAttribute('aria-checked', 'false')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['push'],
      expect.anything(),
    )
  },
}
