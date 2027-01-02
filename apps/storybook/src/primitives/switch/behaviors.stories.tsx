import { Switch } from '@tc96/primitives/switch'
import { expect, fireEvent, fn, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { hasForcedColorsOutline } from '../../test-utils/forced-colors.ts'
import {
  LabeledSwitch,
  RequiredSwitchForm,
  SwitchBeforeNeighbour,
  SwitchInRightToLeft,
  SwitchSizeRow,
  SwitchValueForm,
  SwitchWithDescription,
  type FormArgs,
} from './switch-fixtures.tsx'

const thumbOf = (control: HTMLElement) => {
  const thumb = control.querySelector<HTMLElement>('[data-slot="switch-thumb"]')
  if (!thumb) throw new Error('The switch has no thumb')
  return thumb
}

const motionOf = (element: HTMLElement) =>
  Promise.all(element.getAnimations().map((animation) => animation.finished))

const meta = preview.meta({
  title: 'Primitives/Switch/Behaviors',
  component: Switch,
  tags: ['!autodocs'],
  args: { onCheckedChange: fn() },
  render: (args) => <LabeledSwitch {...args} />,
})

export const TogglesOnClick = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const control = canvas.getByRole('switch', { name: 'Email notifications' })
    await userEvent.click(control)
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(
      true,
      expect.anything(),
    )
    await expect(control).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(control)
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(
      false,
      expect.anything(),
    )
    await expect(control).toHaveAttribute('aria-checked', 'false')
  },
})

export const TogglesOnSpace = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const control = canvas.getByRole('switch', { name: 'Email notifications' })
    await userEvent.tab()
    await expect(control).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(args.onCheckedChange).toHaveBeenCalledOnce()
    await expect(control).toHaveAttribute('aria-checked', 'true')
  },
})

export const TogglesOnEnter = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const control = canvas.getByRole('switch', { name: 'Email notifications' })
    await userEvent.tab()
    await expect(control).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onCheckedChange).toHaveBeenCalledOnce()
    await expect(control).toHaveAttribute('aria-checked', 'true')
  },
})

export const TogglesWhenItsLabelIsClicked = meta.story({
  play: async ({ canvas, userEvent }) => {
    const control = canvas.getByRole('switch', { name: 'Email notifications' })
    await userEvent.click(canvas.getByText('Email notifications'))
    await expect(control).toHaveAttribute('aria-checked', 'true')
  },
})

export const TogglesWhenALabelLinkedByIdIsClicked = meta.story({
  render: (args) => <SwitchWithDescription {...args} />,
  play: async ({ canvas, userEvent }) => {
    const control = canvas.getByRole('switch', { name: 'Email notifications' })
    await userEvent.click(canvas.getByText('Email notifications'))
    await expect(control).toHaveAttribute('aria-checked', 'true')
  },
})

export const IsDescribedByTheTextUnderItsLabel = meta.story({
  render: (args) => <SwitchWithDescription {...args} />,
  play: async ({ canvas }) => {
    const control = canvas.getByRole('switch', { name: 'Email notifications' })
    await expect(control).toHaveAccessibleDescription(
      'Get an email when someone mentions you.',
    )
  },
})

export const KeepsItsStateWhenControlled = meta.story({
  args: { checked: false },
  play: async ({ args, canvas, userEvent }) => {
    const control = canvas.getByRole('switch', { name: 'Email notifications' })
    await userEvent.click(control)
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(
      true,
      expect.anything(),
    )
    await expect(control).toHaveAttribute('aria-checked', 'false')
  },
})

export const ShowsFocusRingFromKeyboard = meta.story({
  play: async ({ canvas, userEvent }) => {
    const control = canvas.getByRole('switch', { name: 'Email notifications' })
    const restingShadow = getComputedStyle(control).boxShadow
    await expect(hasForcedColorsOutline(control)).toBe(false)
    await userEvent.tab()
    await expect(control).toHaveFocus()
    await waitFor(() =>
      expect(getComputedStyle(control).boxShadow).toMatch(/0px 0px 0px 3px/),
    )
    await expect(getComputedStyle(control).boxShadow).not.toBe(restingShadow)
    await expect(hasForcedColorsOutline(control)).toBe(true)
  },
})

export const SlidesTheThumbToTheEndWhenOn = meta.story({
  play: async ({ canvas, userEvent }) => {
    const control = canvas.getByRole('switch', { name: 'Email notifications' })
    const thumb = thumbOf(control)
    const track = control.getBoundingClientRect()
    const off = thumb.getBoundingClientRect()
    await expect(off.left - track.left).toBeLessThan(track.right - off.right)
    await userEvent.click(control)
    await motionOf(thumb)
    const on = thumb.getBoundingClientRect()
    await expect(track.right - on.right).toBeLessThan(on.left - track.left)
  },
})

export const SlidesTheThumbTheOtherWayInRightToLeft = meta.story({
  render: (args) => <SwitchInRightToLeft {...args} />,
  play: async ({ canvas, userEvent }) => {
    const control = canvas.getByRole('switch', { name: 'Email notifications' })
    const thumb = thumbOf(control)
    const track = control.getBoundingClientRect()
    const off = thumb.getBoundingClientRect()
    await expect(track.right - off.right).toBeLessThan(off.left - track.left)
    await userEvent.click(control)
    await motionOf(thumb)
    const on = thumb.getBoundingClientRect()
    await expect(on.left - track.left).toBeLessThan(track.right - on.right)
  },
})

export const KeepsTheTrackInProportionToTheThumb = meta.story({
  render: (args) => <SwitchSizeRow {...args} />,
  play: async ({ canvas }) => {
    for (const name of ['Default', 'Small']) {
      const control = canvas.getByRole('switch', { name })
      const track = control.getBoundingClientRect()
      const thumb = thumbOf(control).getBoundingClientRect()
      await expect(track.height).toBeCloseTo(thumb.height + 2, 0)
      await expect(track.width).toBeCloseTo(thumb.height * 2 - 2, 0)
    }
  },
})

export const DisabledIgnoresClicks = meta.story({
  args: { disabled: true },
  play: async ({ args, canvas }) => {
    const control = canvas.getByRole('switch', { name: 'Email notifications' })
    await expect(control).toHaveAttribute('aria-disabled', 'true')
    await fireEvent.click(control)
    await fireEvent.click(canvas.getByText('Email notifications'))
    await expect(args.onCheckedChange).not.toHaveBeenCalled()
    await expect(control).toHaveAttribute('aria-checked', 'false')
  },
})

export const DisabledIsSkippedByTab = meta.story({
  args: { disabled: true },
  render: (args) => <SwitchBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

export const ReadOnlyIgnoresClicks = meta.story({
  args: { defaultChecked: true, readOnly: true },
  play: async ({ args, canvas, userEvent }) => {
    const control = canvas.getByRole('switch', { name: 'Email notifications' })
    await expect(control).toHaveAttribute('aria-readonly', 'true')
    await userEvent.click(control)
    await expect(args.onCheckedChange).not.toHaveBeenCalled()
    await expect(control).toHaveAttribute('aria-checked', 'true')
  },
})

export const ReadOnlyIgnoresKeys = meta.story({
  args: { defaultChecked: true, readOnly: true },
  play: async ({ args, canvas, userEvent }) => {
    const control = canvas.getByRole('switch', { name: 'Email notifications' })
    await userEvent.tab()
    await expect(control).toHaveFocus()
    await userEvent.keyboard(' ')
    await userEvent.keyboard('{Enter}')
    await expect(args.onCheckedChange).not.toHaveBeenCalled()
    await expect(control).toHaveAttribute('aria-checked', 'true')
  },
})

export const DoesNotSubmitAFormWhileRequiredAndOff = meta
  .type<{ args: FormArgs }>()
  .story({
    args: { onSubmit: fn() },
    render: (args) => <RequiredSwitchForm {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      const control = canvas.getByRole('switch', {
        name: 'Email notifications',
      })
      await expect(control).toHaveAttribute('aria-required', 'true')
      await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
      await expect(args.onSubmit).not.toHaveBeenCalled()
      await expect(control).toHaveAttribute('aria-invalid', 'true')
      await expect(
        canvas.getByText('Turn on email notifications to continue.'),
      ).toBeVisible()
    },
  })

export const SubmitsAFormOnceARequiredSwitchIsOn = meta
  .type<{ args: FormArgs }>()
  .story({
    args: { onSubmit: fn() },
    render: (args) => <RequiredSwitchForm {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      const control = canvas.getByRole('switch', {
        name: 'Email notifications',
      })
      await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
      await expect(control).toHaveAttribute('aria-invalid', 'true')
      await userEvent.click(control)
      await expect(control).not.toHaveAttribute('aria-invalid')
      await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
      await expect(args.onSubmit).toHaveBeenCalledOnce()
    },
  })

export const SubmitsItsValueWithItsForm = meta
  .type<{ args: FormArgs }>()
  .story({
    args: { onSubmit: fn() },
    render: (args) => <SwitchValueForm {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      const control = canvas.getByRole('switch', {
        name: 'Email notifications',
      })
      await userEvent.click(control)
      await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
      await expect(args.onSubmit).toHaveBeenCalledWith('yes')
    },
  })

export const SubmitsItsUncheckedValueWhenOff = meta
  .type<{ args: FormArgs }>()
  .story({
    args: { onSubmit: fn() },
    render: (args) => <SwitchValueForm {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
      await expect(args.onSubmit).toHaveBeenCalledWith('no')
    },
  })
