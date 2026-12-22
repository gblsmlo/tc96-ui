import { Progress } from '@tc96/primitives/progress'
import { expect, isInaccessible } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  LabeledProgress,
  ProgressCanvas,
  ProgressStatuses,
  ProgressWithNextButton,
  progressArgs,
} from './progress-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Progress/Behaviors',
  component: Progress,
  tags: ['!autodocs'],
  decorators: [ProgressCanvas],
  args: progressArgs,
  render: (args) => <LabeledProgress {...args} />,
})

const indicatorIn = (bar: HTMLElement) =>
  bar.querySelector('[data-slot="progress-indicator"]')

const shareOfTrack = (bar: HTMLElement) =>
  (indicatorIn(bar)?.getBoundingClientRect().width ?? Number.NaN) /
  (bar.querySelector('[data-slot="progress-track"]')?.getBoundingClientRect()
    .width ?? Number.NaN)

export const IsNamedByItsLabel = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('progressbar')).toHaveAccessibleName(
      'Upload progress',
    )
  },
})

export const ReportsItsValueAsAPercentage = meta.story({
  play: async ({ canvas }) => {
    const bar = canvas.getByRole('progressbar', { name: 'Upload progress' })
    await expect(bar).toHaveAttribute('aria-valuenow', '40')
    await expect(bar).toHaveAttribute('aria-valuetext', '40%')
    await expect(canvas.getByText('40%')).toBeVisible()
  },
})

export const HidesTheValueTextFromAssistiveTechnology = meta.story({
  play: async ({ canvas }) => {
    const value = canvas.getByText('40%')
    await expect(value).toBeVisible()
    await expect(isInaccessible(value)).toBe(true)
  },
})

export const ShowsTheShareOfACustomMaximum = meta.story({
  args: { max: 60, value: 30 },
  play: async ({ canvas }) => {
    const bar = canvas.getByRole('progressbar', { name: 'Upload progress' })
    await expect(bar).toHaveAttribute('aria-valuenow', '30')
    await expect(canvas.getByText('50%')).toBeVisible()
    await expect(shareOfTrack(bar)).toBeCloseTo(0.5, 2)
  },
})

export const ClampsItsValueToTheMaximum = meta.story({
  args: { value: 150 },
  play: async ({ canvas }) => {
    const bar = canvas.getByRole('progressbar', { name: 'Upload progress' })
    await expect(bar).toHaveAttribute('aria-valuenow', '100')
    await expect(bar).toHaveAttribute('aria-valuetext', '100%')
    await expect(bar).toHaveAttribute('data-complete')
    await expect(shareOfTrack(bar)).toBeCloseTo(1, 2)
  },
})

export const ReportsNoValueWhenIndeterminate = meta.story({
  args: { value: null },
  play: async ({ canvas }) => {
    const bar = canvas.getByRole('progressbar', { name: 'Upload progress' })
    await expect(bar).not.toHaveAttribute('aria-valuenow')
    await expect(bar).toHaveAttribute(
      'aria-valuetext',
      'indeterminate progress',
    )
  },
})

export const MovesItsFillWhenIndeterminate = meta.story({
  args: { value: null },
  play: async ({ canvas }) => {
    const bar = canvas.getByRole('progressbar', { name: 'Upload progress' })
    const fill = indicatorIn(bar)
    await expect(fill?.getBoundingClientRect().height).toBe(
      fill?.parentElement?.getBoundingClientRect().height,
    )
    await expect(fill?.getAnimations()).toHaveLength(1)
  },
})

export const MarksEveryPartWithItsStatus = meta.story({
  render: (args) => <ProgressStatuses {...args} />,
  play: async ({ canvas }) => {
    const statuses = ['data-progressing', 'data-complete', 'data-indeterminate']
    const expected = [
      ['Progressing', 'data-progressing'],
      ['Complete', 'data-complete'],
      ['Indeterminate', 'data-indeterminate'],
    ] as const
    for (const [name, status] of expected) {
      const bar = canvas.getByRole('progressbar', { name })
      const parts = [bar, ...bar.querySelectorAll('[data-slot^="progress-"]')]
      await expect(parts).toHaveLength(5)
      for (const part of parts)
        await expect(
          statuses.filter((attribute) => part.hasAttribute(attribute)),
        ).toEqual([status])
    }
  },
})

export const FillsItsTrackByTheShareWithoutChildren = meta.story({
  args: { 'aria-label': 'Upload progress' },
  render: (args) => <Progress {...args} />,
  play: async ({ canvas }) => {
    const bar = canvas.getByRole('progressbar', { name: 'Upload progress' })
    await expect(shareOfTrack(bar)).toBeCloseTo(0.4, 2)
  },
})

export const FormatsItsValueForTheLocale = meta.story({
  args: {
    format: { style: 'unit', unit: 'megabyte' },
    locale: 'en-US',
    max: 512,
    value: 502,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('progressbar')).toHaveAttribute(
      'aria-valuetext',
      '502 MB',
    )
    await expect(canvas.getByText('502 MB')).toBeVisible()
  },
})

export const AnnouncesAndShowsTextOfItsOwn = meta.story({
  args: {
    getAriaValueText: (_formatted: string | null, value: number | null) =>
      `${value} of 512 MB uploaded`,
    max: 512,
    value: 502,
  },
  render: (args) => (
    <LabeledProgress
      {...args}
      valueText={(_formatted, value) => `${value} / 512 MB`}
    />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('progressbar')).toHaveAttribute(
      'aria-valuetext',
      '502 of 512 MB uploaded',
    )
    await expect(canvas.getByText('502 / 512 MB')).toBeVisible()
  },
})

export const FollowsItsValue = meta.story({
  render: (args) => <ProgressWithNextButton {...args} />,
  play: async ({ canvas, userEvent }) => {
    const bar = canvas.getByRole('progressbar', { name: 'Upload progress' })
    await userEvent.click(canvas.getByRole('button', { name: 'Next step' }))
    await expect(bar).toHaveAttribute('aria-valuenow', '50')
    await Promise.all(
      bar.getAnimations({ subtree: true }).map((motion) => motion.finished),
    )
    await expect(shareOfTrack(bar)).toBeCloseTo(0.5, 2)
  },
})
