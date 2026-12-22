import { Meter } from '@tc96/primitives/meter'
import { expect, isInaccessible } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  LabeledMeter,
  MeterCanvas,
  MeterWithAddButton,
  MeterWithoutTrack,
  MetersPastTheRange,
  meterArgs,
} from './meter-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Meter/Behaviors',
  component: Meter,
  tags: ['!autodocs'],
  decorators: [MeterCanvas],
  args: meterArgs,
  render: (args) => <LabeledMeter {...args} />,
})

const shareOfTrack = (meter: HTMLElement) => {
  const width = (slot: string) =>
    meter.querySelector(`[data-slot="${slot}"]`)?.getBoundingClientRect()
      .width ?? Number.NaN
  return width('meter-indicator') / width('meter-track')
}

export const IsNamedByItsLabel = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('meter')).toHaveAccessibleName('Storage used')
  },
})

export const HidesTheValueTextFromAssistiveTechnology = meta.story({
  play: async ({ canvas }) => {
    const value = canvas.getByText('60%')
    await expect(value).toBeVisible()
    await expect(isInaccessible(value)).toBe(true)
  },
})

export const FillsItsTrackByTheShareWithoutChildren = meta.story({
  args: { 'aria-label': 'Storage used' },
  render: (args) => <Meter {...args} />,
  play: async ({ canvas }) => {
    const meter = canvas.getByRole('meter', { name: 'Storage used' })
    await expect(shareOfTrack(meter)).toBeCloseTo(0.6, 2)
  },
})

export const ReplacesItsTrackWithItsChildren = meta.story({
  render: (args) => <MeterWithoutTrack {...args} />,
  play: async ({ canvas }) => {
    const meter = canvas.getByRole('meter', { name: 'Storage used' })
    await expect(meter).toHaveAttribute('aria-valuenow', '60')
    await expect(meter.querySelector('[data-slot="meter-track"]')).toBeNull()
  },
})

export const ShowsTheShareOfACustomRange = meta.story({
  args: { max: 80, min: 20, value: 35 },
  play: async ({ canvas }) => {
    const meter = canvas.getByRole('meter', { name: 'Storage used' })
    await expect(meter).toHaveAttribute('aria-valuetext', '25%')
    await expect(canvas.getByText('25%')).toBeVisible()
    await expect(shareOfTrack(meter)).toBeCloseTo(0.25, 2)
  },
})

export const ClampsItsValueToTheRange = meta.story({
  args: { max: 80, min: 20 },
  render: (args) => <MetersPastTheRange {...args} />,
  play: async ({ canvas }) => {
    const expected = [
      ['Above max', '80', 1],
      ['Below min', '20', 0],
      ['Not a number', '20', 0],
    ] as const
    for (const [name, now, share] of expected) {
      const meter = canvas.getByRole('meter', { name })
      await expect(meter).toHaveAttribute('aria-valuenow', now)
      await expect(shareOfTrack(meter)).toBeCloseTo(share, 2)
    }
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
    await expect(canvas.getByRole('meter')).toHaveAttribute(
      'aria-valuetext',
      '502 MB',
    )
    await expect(canvas.getByText('502 MB')).toBeVisible()
  },
})

export const AnnouncesAndShowsTextOfItsOwn = meta.story({
  args: {
    getAriaValueText: (formattedValue: string) => `Usage ${formattedValue}`,
    value: 150,
  },
  render: (args) => (
    <LabeledMeter
      {...args}
      valueText={(formattedValue) => `Usage ${formattedValue}`}
    />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('meter')).toHaveAttribute(
      'aria-valuetext',
      'Usage 100%',
    )
    await expect(canvas.getByText('Usage 100%')).toBeVisible()
  },
})

export const PassesTheUnclampedValueToItsTextFunctions = meta.story({
  args: {
    getAriaValueText: (_formatted: string, value: number) =>
      `${value} of 10 GB used`,
    max: 10,
    value: 12,
  },
  render: (args) => (
    <LabeledMeter
      {...args}
      valueText={(_formatted, value) => `${value} / 10 GB`}
    />
  ),
  play: async ({ canvas }) => {
    const meter = canvas.getByRole('meter', { name: 'Storage used' })
    await expect(meter).toHaveAttribute('aria-valuenow', '10')
    await expect(shareOfTrack(meter)).toBeCloseTo(1, 2)
    await expect(meter).toHaveAttribute('aria-valuetext', '12 of 10 GB used')
    await expect(canvas.getByText('12 / 10 GB')).toBeVisible()
  },
})

export const FollowsItsValue = meta.story({
  render: (args) => <MeterWithAddButton {...args} />,
  play: async ({ canvas, userEvent }) => {
    const meter = canvas.getByRole('meter', { name: 'Storage used' })
    await expect(canvas.getByText('0%')).toBeVisible()
    await expect(shareOfTrack(meter)).toBe(0)
    const add = canvas.getByRole('button', { name: 'Add 25' })
    await userEvent.click(add)
    await userEvent.click(add)
    await expect(meter).toHaveAttribute('aria-valuetext', '50%')
    await expect(canvas.getByText('50%')).toBeVisible()
    await Promise.all(
      meter.getAnimations({ subtree: true }).map((motion) => motion.finished),
    )
    await expect(shareOfTrack(meter)).toBeCloseTo(0.5, 2)
  },
})
