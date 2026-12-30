import { CheckboxCard, type CheckboxCardProps } from '@tc96/patterns'
import { expect, fireEvent, fn, waitFor } from 'storybook/test'
import { CheckboxCardCanvas, checkboxCardArgs } from './checkbox-card-fixtures'
import { StackedCards } from './checkbox-card-harness'
import preview from '../../../.storybook/preview'

type CheckboxCardStoryArgs = CheckboxCardProps & {
  onValueChange?: (value: string[]) => void
}

const meta = preview.type<{ args: CheckboxCardStoryArgs }>().meta({
  args: { ...checkboxCardArgs, onCheckedChange: fn() },
  component: CheckboxCard,
  decorators: [CheckboxCardCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/CheckboxCard/Behaviors',
})

export const ClickOnTheTextTogglesTheCheckbox = meta.story({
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
})

export const DisabledIgnoresClicks = meta.story({
  args: { disabled: true },
  play: async ({ args, canvas }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Label text' })
    await expect(checkbox).toHaveAttribute('aria-disabled', 'true')
    fireEvent.click(canvas.getByText('Label text'))
    fireEvent.click(canvas.getByText('Describe what checking the box does.'))
    await expect(checkbox).toHaveAttribute('aria-checked', 'false')
    await expect(args.onCheckedChange).not.toHaveBeenCalled()
  },
})

export const GroupTogglesEachCard = meta.story({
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
})
