import { Toggle } from '@tc96/primitives/toggle'
import { expect, fn, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { hasForcedColorsOutline } from '../../test-utils/forced-colors.ts'
import {
  ToggleBeforeNeighbour,
  ToggleInForm,
  type ToggleInFormArgs,
  ToggleSizeRow,
  toggleArgs,
  toggleSizes,
} from './toggle-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Toggle/Behaviors',
  component: Toggle,
  tags: ['!autodocs'],
  args: { ...toggleArgs, onPressedChange: fn() },
})

export const TogglesOnClick = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const toggle = canvas.getByRole('button', { name: 'Bold' })
    await userEvent.click(toggle)
    await expect(args.onPressedChange).toHaveBeenLastCalledWith(
      true,
      expect.anything(),
    )
    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(toggle)
    await expect(args.onPressedChange).toHaveBeenLastCalledWith(
      false,
      expect.anything(),
    )
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  },
})

export const TogglesOnSpace = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const toggle = canvas.getByRole('button', { name: 'Bold' })
    await userEvent.tab()
    await expect(toggle).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(args.onPressedChange).toHaveBeenCalledOnce()
    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  },
})

export const TogglesOnEnter = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const toggle = canvas.getByRole('button', { name: 'Bold' })
    await userEvent.tab()
    await expect(toggle).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onPressedChange).toHaveBeenCalledOnce()
    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  },
})

export const ShowsFocusRingFromKeyboard = meta.story({
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole('button', { name: 'Bold' })
    const restingShadow = getComputedStyle(toggle).boxShadow
    await expect(hasForcedColorsOutline(toggle)).toBe(false)
    await userEvent.tab()
    await expect(toggle).toHaveFocus()
    await waitFor(() =>
      expect(getComputedStyle(toggle).boxShadow).toMatch(/0px 0px 0px 3px/),
    )
    await expect(getComputedStyle(toggle).boxShadow).not.toBe(restingShadow)
    await expect(hasForcedColorsOutline(toggle)).toBe(true)
  },
})

export const KeepsItsStateWhenControlled = meta.story({
  args: { pressed: false },
  play: async ({ args, canvas, userEvent }) => {
    const toggle = canvas.getByRole('button', { name: 'Bold' })
    await userEvent.click(toggle)
    await expect(args.onPressedChange).toHaveBeenLastCalledWith(
      true,
      expect.anything(),
    )
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  },
})

export const KeepsItsStateWhenTheChangeIsCanceled = meta.story({
  args: {
    onPressedChange: fn((_pressed, eventDetails) => eventDetails.cancel()),
  },
  play: async ({ args, canvas, userEvent }) => {
    const toggle = canvas.getByRole('button', { name: 'Bold' })
    await userEvent.click(toggle)
    await expect(args.onPressedChange).toHaveBeenCalledOnce()
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  },
})

export const DisabledIsSkippedByTab = meta.story({
  args: { disabled: true },
  render: (args) => <ToggleBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

export const DoesNotSubmitItsForm = meta
  .type<{ args: ToggleInFormArgs }>()
  .story({
    args: { onSubmit: fn(), type: 'submit' },
    render: (args) => <ToggleInForm {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      const toggle = canvas.getByRole('button', { name: 'Bold' })
      await userEvent.click(toggle)
      await expect(toggle).toHaveAttribute('aria-pressed', 'true')
      await expect(args.onPressedChange).toHaveBeenCalledOnce()
      await expect(args.onSubmit).not.toHaveBeenCalled()
    },
  })

export const GrowsTallerWithEachSize = meta.story({
  render: (args) => <ToggleSizeRow {...args} />,
  play: async ({ canvas }) => {
    const heights = toggleSizes.map(
      (size) =>
        canvas.getByRole('button', { name: size }).getBoundingClientRect()
          .height,
    )
    await expect(heights).toEqual([...new Set(heights)].sort((a, b) => a - b))
  },
})
