import { Slider } from '@tc96/primitives/slider'
import { expect, fn, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { hasForcedColorsOutline } from '../../test-utils/forced-colors.ts'
import {
  ComposedSlider,
  ControlledSlider,
  SliderBeforeNeighbour,
  SliderCanvas,
  SliderForm,
  type SliderFormArgs,
  rangeThumbLabel,
  rangeValue,
  sliderArgs,
} from './slider-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Slider/Behaviors',
  component: Slider,
  tags: ['!autodocs'],
  decorators: [SliderCanvas],
  args: { ...sliderArgs, onValueChange: fn(), onValueCommitted: fn() },
  render: (args) => <ComposedSlider {...args} />,
})

export const NamesItsThumbFromTheFieldLabel = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('group', { name: 'Opacity' })).toBeVisible()
    await expect(
      canvas.getByRole('slider', { name: 'Opacity' }),
    ).toBeInTheDocument()
  },
})

export const ReportsAKeyboardChangeAndItsCommit = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const thumb = canvas.getByRole('slider', { name: 'Opacity' })
    await userEvent.tab()
    await expect(thumb).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledWith(
      51,
      expect.objectContaining({ reason: 'keyboard' }),
    )
    await expect(args.onValueCommitted).toHaveBeenCalledOnce()
    await expect(args.onValueCommitted).toHaveBeenCalledWith(
      51,
      expect.objectContaining({ reason: 'keyboard' }),
    )
  },
})

export const MarksItselfDirtyAndTouchedAfterAChange = meta.story({
  play: async ({ canvas, userEvent }) => {
    const group = canvas.getByRole('group', { name: 'Opacity' })
    await expect(group).not.toHaveAttribute('data-dirty')
    await expect(group).not.toHaveAttribute('data-touched')
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    await expect(group).toHaveAttribute('data-dirty')
    await expect(group).toHaveAttribute('data-touched')
  },
})

export const StopsAtItsMinimumAndMaximum = meta.story({
  args: { defaultValue: 40, max: 90, min: 10 },
  play: async ({ canvas, userEvent }) => {
    const thumb = canvas.getByRole('slider', { name: 'Opacity' })
    await userEvent.tab()
    await expect(thumb).toHaveFocus()
    await userEvent.keyboard('{Home}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '10')
    await userEvent.keyboard('{ArrowLeft}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '10')
    await userEvent.keyboard('{End}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '90')
    await userEvent.keyboard('{ArrowRight}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '90')
  },
})

export const MovesByTheGivenStep = meta.story({
  args: { step: 5 },
  play: async ({ canvas, userEvent }) => {
    const thumb = canvas.getByRole('slider', { name: 'Opacity' })
    await userEvent.tab()
    await expect(thumb).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '55')
    await userEvent.keyboard('{ArrowUp}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '60')
    await userEvent.keyboard('{ArrowLeft}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '55')
    await userEvent.keyboard('{ArrowDown}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '50')
  },
})

export const TakesLargeStepsWithShiftAndPageKeys = meta.story({
  play: async ({ canvas, userEvent }) => {
    const thumb = canvas.getByRole('slider', { name: 'Opacity' })
    await userEvent.tab()
    await expect(thumb).toHaveFocus()
    await userEvent.keyboard('{Shift>}{ArrowRight}{/Shift}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '60')
    await userEvent.keyboard('{PageUp}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '70')
    await userEvent.keyboard('{PageDown}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '60')
    await userEvent.keyboard('{Shift>}{ArrowLeft}{/Shift}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '50')
  },
})

export const NamesEachThumbOfARange = meta.story({
  args: { defaultValue: rangeValue, getAriaLabel: rangeThumbLabel },
  play: async ({ canvas }) => {
    const thumbs = canvas.getAllByRole('slider')
    await expect(thumbs).toHaveLength(2)
    await expect(thumbs[0]).toHaveAccessibleName('Minimum')
    await expect(thumbs[1]).toHaveAccessibleName('Maximum')
  },
})

export const SaysWhichEndOfTheRangeEachThumbIs = meta.story({
  args: { defaultValue: rangeValue, getAriaLabel: rangeThumbLabel },
  play: async ({ canvas }) => {
    const minimum = canvas.getByRole('slider', { name: 'Minimum' })
    const maximum = canvas.getByRole('slider', { name: 'Maximum' })
    await expect(minimum).toHaveAttribute('aria-valuetext', '25 start range')
    await expect(maximum).toHaveAttribute('aria-valuetext', '75 end range')
  },
})

export const ShowsBothValuesOfARange = meta.story({
  args: { defaultValue: rangeValue, getAriaLabel: rangeThumbLabel },
  play: async ({ canvas, userEvent }) => {
    const minimum = canvas.getByRole('slider', { name: 'Minimum' })
    const maximum = canvas.getByRole('slider', { name: 'Maximum' })
    const output = canvas.getByRole('status')
    await expect(output).toHaveTextContent('25 – 75')
    await expect(output).toHaveAttribute('for', `${minimum.id} ${maximum.id}`)
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    await expect(output).toHaveTextContent('26 – 75')
  },
})

export const KeepsTheThumbsTheMinimumDistanceApart = meta.story({
  args: {
    defaultValue: rangeValue,
    getAriaLabel: rangeThumbLabel,
    minStepsBetweenValues: 10,
  },
  play: async ({ args, canvas, userEvent }) => {
    const minimum = canvas.getByRole('slider', { name: 'Minimum' })
    const maximum = canvas.getByRole('slider', { name: 'Maximum' })
    await userEvent.tab()
    await expect(minimum).toHaveFocus()
    await userEvent.keyboard('{End}')
    await expect(minimum).toHaveAttribute('aria-valuenow', '65')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      [65, 75],
      expect.anything(),
    )
    await userEvent.keyboard('{ArrowRight}')
    await expect(maximum).toHaveAttribute('aria-valuenow', '75')
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(minimum).toHaveAttribute('aria-valuenow', '65')
  },
})

export const FormatsItsValueAsAsked = meta.story({
  args: { format: { style: 'unit', unit: 'percent' }, locale: 'en-US' },
  play: async ({ canvas, userEvent }) => {
    const thumb = canvas.getByRole('slider', { name: 'Opacity' })
    const output = canvas.getByRole('status')
    await expect(output).toHaveTextContent('50%')
    await expect(thumb).toHaveAttribute('aria-valuetext', '50%')
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    await expect(thumb).toHaveAttribute('aria-valuetext', '51%')
    await expect(output).toHaveTextContent('51%')
  },
})

export const MovesUpTowardsTheMaximumWhenVertical = meta.story({
  args: { orientation: 'vertical' },
  play: async ({ canvas, userEvent }) => {
    const thumb = canvas.getByRole('slider', { name: 'Opacity' })
    await expect(thumb).toHaveAttribute('aria-orientation', 'vertical')
    await waitFor(() => expect(thumb).toBeVisible())
    const startTop = thumb.getBoundingClientRect().top
    await userEvent.tab()
    await userEvent.keyboard('{End}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '100')
    await waitFor(() =>
      expect(thumb.getBoundingClientRect().top).toBeLessThan(startTop - 40),
    )
  },
})

export const MovesToWhereItsTrackIsPressed = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    const thumb = canvas.getByRole('slider', { name: 'Opacity' })
    const control = canvasElement.querySelector('[data-slot="slider-control"]')
    if (!control) throw new Error('The slider renders no control')
    const { left, top, width, height } = control.getBoundingClientRect()
    await userEvent.pointer({
      coords: { clientX: left + width * 0.8, clientY: top + height / 2 },
      keys: '[MouseLeft]',
      target: control,
    })
    await expect(Number(thumb.getAttribute('aria-valuenow'))).toBeGreaterThan(
      70,
    )
  },
})

export const FollowsTheValueItIsGiven = meta.story({
  render: (args) => <ControlledSlider {...args} />,
  play: async ({ canvas, userEvent }) => {
    const thumb = canvas.getByRole('slider', { name: 'Opacity' })
    await waitFor(() => expect(thumb).toBeVisible())
    const startLeft = thumb.getBoundingClientRect().left
    await userEvent.click(canvas.getByRole('button', { name: 'Set to 80' }))
    await expect(thumb).toHaveAttribute('aria-valuenow', '80')
    await waitFor(() =>
      expect(thumb.getBoundingClientRect().left).toBeGreaterThan(
        startLeft + 40,
      ),
    )
  },
})

export const DisabledIsSkippedByTab = meta.story({
  args: { disabled: true },
  render: (args) => <SliderBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    const thumb = canvas.getByRole('slider', { name: 'Opacity' })
    await expect(thumb).toBeDisabled()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

export const KeepsItsThumbsInsideTheTrack = meta.story({
  args: { defaultValue: [0, 100], getAriaLabel: rangeThumbLabel },
  play: async ({ canvas }) => {
    const minimum = canvas.getByRole('slider', { name: 'Minimum' })
    const maximum = canvas.getByRole('slider', { name: 'Maximum' })
    const group = canvas.getByRole('group', { name: 'Opacity' })
    await waitFor(() => expect(minimum).toBeVisible())
    await waitFor(async () => {
      const bounds = group.getBoundingClientRect()
      await expect(minimum.getBoundingClientRect().left).toBeGreaterThanOrEqual(
        bounds.left - 1,
      )
      await expect(maximum.getBoundingClientRect().right).toBeLessThanOrEqual(
        bounds.right + 1,
      )
    })
  },
})

export const SubmitsBothValuesUnderItsName = meta
  .type<{ args: SliderFormArgs }>()
  .story({
    args: {
      defaultValue: rangeValue,
      getAriaLabel: rangeThumbLabel,
      onSave: fn(),
    },
    render: (args) => <SliderForm {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
      await expect(args.onSave).toHaveBeenCalledOnce()
      await expect(args.onSave).toHaveBeenCalledWith(['25', '75'])
    },
  })

export const ShowsFocusRingFromKeyboard = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    const thumb = canvasElement.querySelector('[data-slot="slider-thumb"]')
    if (!thumb) throw new Error('The slider renders no thumb')
    const restingShadow = getComputedStyle(thumb).boxShadow
    await expect(hasForcedColorsOutline(thumb)).toBe(false)
    await userEvent.tab()
    await expect(canvas.getByRole('slider', { name: 'Opacity' })).toHaveFocus()
    await waitFor(() =>
      expect(getComputedStyle(thumb).boxShadow).toMatch(/0px 0px 0px 3px/),
    )
    await expect(getComputedStyle(thumb).boxShadow).not.toBe(restingShadow)
    await expect(hasForcedColorsOutline(thumb)).toBe(true)
  },
})
