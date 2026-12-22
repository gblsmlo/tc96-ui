import { SegmentedControl } from '@tc96/primitives/segmented-control'
import {
  expect,
  fireEvent,
  fn,
  isInaccessible,
  waitFor,
  within,
} from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ButtonItemsInForm,
  ComposedSegmentedControl,
  ItemWithItsOwnSize,
  RadioItemsInForm,
  segmentedControlArgs,
  SegmentedControlSizeColumn,
  segmentedControlSizes,
  SegmentedControlWithRenamableItem,
  type FormArgs,
  type ValueChangeArgs,
} from './segmented-control-fixtures.tsx'

const indicatorOf = (root: HTMLElement) => {
  const indicator = root.querySelector<HTMLElement>(
    '[data-slot="segmented-control-indicator"]',
  )
  if (!indicator) throw new Error('The indicator is not rendered')
  return indicator
}

const distanceBetween = (indicator: HTMLElement, item: HTMLElement) => {
  const target = item.getBoundingClientRect()
  const pill = indicator.getBoundingClientRect()
  return Math.max(
    Math.abs(pill.left - target.left),
    Math.abs(pill.top - target.top),
    Math.abs(pill.width - target.width),
    Math.abs(pill.height - target.height),
  )
}

const meta = preview.type<{ args: ValueChangeArgs }>().meta({
  title: 'Primitives/SegmentedControl/Behaviors',
  component: SegmentedControl,
  tags: ['!autodocs'],
  args: { ...segmentedControlArgs, onValueChange: fn() },
  render: (args) => <ComposedSegmentedControl {...args} />,
})

export const NamesTheElementItRenders = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('radiogroup', { name: 'Range' }),
    ).toBeVisible()
  },
})

export const ChecksTheClickedItem = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const week = canvas.getByRole('radio', { name: 'Week' })
    const month = canvas.getByRole('radio', { name: 'Month' })
    await expect(week).toBeChecked()
    await userEvent.click(month)
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledWith('month')
    await expect(week).not.toBeChecked()
    await expect(month).toBeChecked()
  },
})

export const MovesTheSelectionWithArrowKeys = meta.story({
  play: async ({ canvas, userEvent }) => {
    const week = canvas.getByRole('radio', { name: 'Week' })
    const month = canvas.getByRole('radio', { name: 'Month' })
    await userEvent.tab()
    await expect(week).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(month).toHaveFocus()
    await expect(month).toBeChecked()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(week).toHaveFocus()
    await expect(week).toBeChecked()
  },
})

export const DisabledItemIgnoresClicks = meta.story({
  render: (args) => <ComposedSegmentedControl {...args} disabledItem />,
  play: async ({ args, canvas }) => {
    const month = canvas.getByRole('radio', { name: 'Month' })
    await expect(month).toHaveAttribute('aria-disabled', 'true')
    await fireEvent.click(month)
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(month).not.toBeChecked()
  },
})

export const DisabledItemIsSkippedByArrowKeys = meta.story({
  render: (args) => <ComposedSegmentedControl {...args} disabledItem />,
  play: async ({ canvas, userEvent }) => {
    const week = canvas.getByRole('radio', { name: 'Week' })
    const day = canvas.getByRole('radio', { name: 'Day' })
    await userEvent.tab()
    await expect(week).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(day).toHaveFocus()
  },
})

export const MovesTheHighlightToTheClickedItem = meta.story({
  play: async ({ canvas, userEvent }) => {
    const indicator = indicatorOf(canvas.getByRole('radiogroup'))
    await waitFor(() =>
      expect(
        distanceBetween(indicator, canvas.getByRole('radio', { name: 'Week' })),
      ).toBeLessThanOrEqual(1),
    )
    const month = canvas.getByRole('radio', { name: 'Month' })
    await userEvent.click(month)
    await waitFor(() =>
      expect(distanceBetween(indicator, month)).toBeLessThanOrEqual(1),
    )
    await expect(distanceBetween(indicator, month)).toBeLessThanOrEqual(1)
  },
})

export const KeepsTheHighlightOverAnItemThatResizes = meta.story({
  render: ({ onValueChange, ...args }) => (
    <SegmentedControlWithRenamableItem {...args} />
  ),
  play: async ({ canvas, userEvent }) => {
    const indicator = indicatorOf(canvas.getByRole('radiogroup'))
    const week = canvas.getByRole('radio', { name: 'Week' })
    await waitFor(() =>
      expect(distanceBetween(indicator, week)).toBeLessThanOrEqual(1),
    )
    const restingWidth = week.getBoundingClientRect().width
    await userEvent.click(canvas.getByRole('button', { name: 'Rename week' }))
    await expect(week.getBoundingClientRect().width).toBeGreaterThan(
      restingWidth,
    )
    await waitFor(() =>
      expect(distanceBetween(indicator, week)).toBeLessThanOrEqual(1),
    )
    await expect(distanceBetween(indicator, week)).toBeLessThanOrEqual(1)
  },
})

export const ShowsTheHighlightOnlyOnceAnItemIsPicked = meta.story({
  render: (args) => <ComposedSegmentedControl {...args} value="none" />,
  play: async ({ canvas, userEvent }) => {
    const indicator = indicatorOf(canvas.getByRole('radiogroup'))
    await expect(indicator).not.toBeVisible()
    const day = canvas.getByRole('radio', { name: 'Day' })
    await userEvent.click(day)
    await waitFor(() => expect(indicator).toBeVisible())
    await waitFor(() =>
      expect(distanceBetween(indicator, day)).toBeLessThanOrEqual(1),
    )
  },
})

export const HidesTheHighlightFromAssistiveTechnology = meta.story({
  play: async ({ canvas }) => {
    const indicator = indicatorOf(canvas.getByRole('radiogroup'))
    await expect(indicator).toBeVisible()
    await expect(isInaccessible(indicator)).toBe(true)
  },
})

export const HighlightsTheCurrentPageLink = meta.story({
  render: (args) => <ComposedSegmentedControl {...args} element="link" />,
  play: async ({ canvas }) => {
    const indicator = indicatorOf(canvas.getByRole('navigation'))
    await waitFor(() =>
      expect(
        distanceBetween(indicator, canvas.getByRole('link', { name: 'Week' })),
      ).toBeLessThanOrEqual(1),
    )
    await expect(
      distanceBetween(indicator, canvas.getByRole('link', { name: 'Week' })),
    ).toBeLessThanOrEqual(1)
  },
})

export const RendersLinksWithoutAButtonType = meta.story({
  render: (args) => <ComposedSegmentedControl {...args} element="link" />,
  play: async ({ canvas }) => {
    for (const link of canvas.getAllByRole('link')) {
      await expect(link).not.toHaveAttribute('type')
    }
  },
})

export const ClearsTheHighlightWhenAToggleIsPressedAgain = meta.story({
  render: (args) => <ComposedSegmentedControl {...args} element="toggle" />,
  play: async ({ args, canvas, userEvent }) => {
    const indicator = indicatorOf(canvas.getByRole('group'))
    const week = canvas.getByRole('button', { name: 'Week' })
    await expect(week).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(week)
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledWith([])
    await expect(week).toHaveAttribute('aria-pressed', 'false')
    await waitFor(() => expect(indicator).not.toBeVisible())
  },
})

export const GrowsTallerWithEachSize = meta.story({
  render: (args) => <SegmentedControlSizeColumn {...args} />,
  play: async ({ canvas }) => {
    const heights = segmentedControlSizes.map(
      (size) =>
        within(canvas.getByRole('radiogroup', { name: size })).getByRole(
          'radio',
          { name: 'Day' },
        ).offsetHeight,
    )
    await expect(heights).toEqual([...new Set(heights)].sort((a, b) => a - b))
  },
})

export const KeepsTheSizeAnItemSets = meta.story({
  args: { size: 'sm' },
  render: ({ onValueChange, ...args }) => <ItemWithItsOwnSize {...args} />,
  play: async ({ canvas }) => {
    const day = canvas.getByRole('button', { name: 'Day' })
    const week = canvas.getByRole('button', { name: 'Week' })
    await expect(week.offsetHeight).toBeGreaterThan(day.offsetHeight)
  },
})

export const DoesNotSubmitItsFormByDefault = meta
  .type<{ args: FormArgs }>()
  .story({
    args: { onSubmit: fn() },
    render: ({ onValueChange, ...args }) => <ButtonItemsInForm {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      await userEvent.click(canvas.getByRole('button', { name: 'Day' }))
      await expect(args.onSubmit).not.toHaveBeenCalled()
    },
  })

export const SubmitsTheCheckedItemWithItsForm = meta
  .type<{ args: FormArgs }>()
  .story({
    args: { onSubmit: fn() },
    render: ({ onValueChange, ...args }) => <RadioItemsInForm {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      await userEvent.click(canvas.getByRole('radio', { name: 'Month' }))
      await userEvent.click(canvas.getByRole('button', { name: 'Apply' }))
      await expect(args.onSubmit).toHaveBeenCalledOnce()
      await expect(args.onSubmit).toHaveBeenCalledWith('month')
    },
  })
