import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  Meter,
  MeterIndicator,
  MeterLabel,
  type MeterPrimitive,
  MeterTrack,
  MeterValue,
} from '@tc96/primitives/meter'
import { useState } from 'react'
import {
  expect,
  isInaccessible,
  userEvent,
  waitFor,
  within,
} from 'storybook/test'
import { MeterCanvas } from './meter-frame.tsx'

const BareMeter = (props: MeterPrimitive.Root.Props) => (
  <Meter {...props}>
    <MeterTrack>
      <MeterIndicator />
    </MeterTrack>
  </Meter>
)

const LabeledMeter = (props: MeterPrimitive.Root.Props) => (
  <Meter {...props}>
    <div className="flex items-center gap-2">
      <MeterLabel>Label text</MeterLabel>
      <MeterValue className="ms-auto" />
    </div>
    <MeterTrack>
      <MeterIndicator />
    </MeterTrack>
  </Meter>
)

const meta = {
  args: { value: 60 },
  component: Meter,
  decorators: [MeterCanvas],
  parameters: { layout: 'centered' },
  render: (args) => <LabeledMeter {...args} />,
  subcomponents: { MeterIndicator, MeterLabel, MeterTrack, MeterValue },
  title: 'Primitives/Meter',
} satisfies Meta<typeof Meter>

export default meta

type Story = StoryObj<typeof meta>

const partIn = (container: HTMLElement, slot: string) => {
  const part = container.querySelector(`[data-slot="${slot}"]`)
  if (!(part instanceof HTMLElement))
    throw new Error(`The part ${slot} did not render.`)
  return part
}

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const meter = within(canvasElement).getByRole('meter', {
      name: 'Label text',
    })
    const label = partIn(canvasElement, 'meter-label')
    await expect(meter).toHaveAttribute('aria-labelledby', label.id)
    await expect(meter).not.toHaveAttribute('data-slot')
    for (const slot of [
      'meter-label',
      'meter-value',
      'meter-track',
      'meter-indicator',
    ])
      await expect(
        meter.querySelectorAll(`[data-slot="${slot}"]`),
      ).toHaveLength(1)
    const value = partIn(meter, 'meter-value')
    await expect(value).toHaveTextContent('60%')
    await expect(isInaccessible(value)).toBe(true)
    await expect(isInaccessible(meter)).toBe(false)
  },
}

export const BarOnly: Story = {
  render: (args) => <Meter {...args} aria-label="Label text" />,
  play: async ({ canvasElement }) => {
    const meter = within(canvasElement).getByRole('meter', {
      name: 'Label text',
    })
    const track = partIn(meter, 'meter-track')
    const indicator = partIn(track, 'meter-indicator')
    await expect(indicator.style.width).toBe('60%')
    await expect(track.getBoundingClientRect().height).toBe(8)
    await expect(indicator.getBoundingClientRect().height).toBe(8)
  },
}

export const ChildrenReplaceTrack: Story = {
  render: (args) => (
    <Meter {...args}>
      <MeterLabel>Label text</MeterLabel>
      <MeterValue />
    </Meter>
  ),
  play: async ({ canvasElement }) => {
    const meter = within(canvasElement).getByRole('meter', {
      name: 'Label text',
    })
    await expect(meter).toHaveAttribute('aria-valuenow', '60')
    await expect(meter.querySelector('[data-slot="meter-track"]')).toBeNull()
    await expect(
      meter.querySelector('[data-slot="meter-indicator"]'),
    ).toBeNull()
  },
}

export const ValueBeside: Story = {
  render: (args) => (
    <Meter {...args}>
      <MeterLabel>Label text</MeterLabel>
      <div className="flex items-center gap-3">
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
        <MeterValue />
      </div>
    </Meter>
  ),
}

export const CustomRange: Story = {
  args: { max: 80, min: 20, value: 35 },
  play: async ({ canvasElement }) => {
    const meter = within(canvasElement).getByRole('meter')
    await expect(meter).toHaveAttribute('aria-valuemin', '20')
    await expect(meter).toHaveAttribute('aria-valuemax', '80')
    await expect(meter).toHaveAttribute('aria-valuenow', '35')
    await expect(meter).toHaveAttribute('aria-valuetext', '25%')
    await expect(partIn(meter, 'meter-value')).toHaveTextContent('25%')
    await expect(partIn(meter, 'meter-indicator').style.width).toBe('25%')
  },
}

export const ClampsToRange: Story = {
  args: { max: 80, min: 20 },
  tags: ['!dev', '!autodocs'],
  render: (args) => (
    <div className="flex flex-col gap-4">
      <BareMeter {...args} aria-label="Above max" value={150} />
      <BareMeter {...args} aria-label="Below min" value={5} />
      <BareMeter {...args} aria-label="Not a number" value={Number.NaN} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const expected = [
      ['Above max', '80', '100%'],
      ['Below min', '20', '0%'],
      ['Not a number', '20', '0%'],
    ] as const
    for (const [name, now, share] of expected) {
      const meter = canvas.getByRole('meter', { name })
      await expect(meter).toHaveAttribute('aria-valuenow', now)
      await expect(meter).toHaveAttribute('aria-valuetext', share)
      await expect(partIn(meter, 'meter-indicator').style.width).toBe(share)
    }
  },
}

export const FormattedValue: Story = {
  args: {
    format: { style: 'unit', unit: 'megabyte' },
    locale: 'en-US',
    max: 512,
    value: 502,
  },
  play: async ({ canvasElement }) => {
    const meter = within(canvasElement).getByRole('meter')
    await expect(meter).toHaveAttribute('aria-valuetext', '502 MB')
    await expect(partIn(meter, 'meter-value')).toHaveTextContent('502 MB')
  },
}

export const CustomText: Story = {
  args: {
    getAriaValueText: (formattedValue: string) => `Usage ${formattedValue}`,
    value: 150,
  },
  render: (args) => (
    <Meter {...args}>
      <div className="flex items-center gap-2">
        <MeterLabel>Label text</MeterLabel>
        <MeterValue className="ms-auto">
          {(formattedValue) => `Usage ${formattedValue}`}
        </MeterValue>
      </div>
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>
  ),
  play: async ({ canvasElement }) => {
    const meter = within(canvasElement).getByRole('meter')
    await expect(meter).toHaveAttribute('aria-valuetext', 'Usage 100%')
    await expect(partIn(meter, 'meter-value')).toHaveTextContent('Usage 100%')
  },
}

export const RawValue: Story = {
  args: {
    getAriaValueText: (_formatted: string, value: number) =>
      `${value} of 10 GB used`,
    max: 10,
    value: 12,
  },
  render: (args) => (
    <Meter {...args}>
      <div className="flex items-center gap-2">
        <MeterLabel>Storage</MeterLabel>
        <MeterValue className="ms-auto">
          {(_formatted, value) => `${value} / 10 GB`}
        </MeterValue>
      </div>
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>
  ),
  play: async ({ canvasElement }) => {
    const meter = within(canvasElement).getByRole('meter', { name: 'Storage' })
    await expect(meter).toHaveAttribute('aria-valuenow', '10')
    await expect(partIn(meter, 'meter-indicator').style.width).toBe('100%')
    await expect(meter).toHaveAttribute('aria-valuetext', '12 of 10 GB used')
    await expect(partIn(meter, 'meter-value')).toHaveTextContent('12 / 10 GB')
  },
}

const Adjustable = () => {
  const [value, setValue] = useState(0)
  return (
    <div className="flex flex-col items-start gap-4">
      <LabeledMeter value={value} />
      <Button
        onClick={() => setValue((current) => Math.min(current + 25, 100))}
        size="sm"
        variant="outline"
      >
        Add 25
      </Button>
    </div>
  )
}

export const FollowsValue: Story = {
  render: () => <Adjustable />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const meter = canvas.getByRole('meter', { name: 'Label text' })
    const indicator = partIn(meter, 'meter-indicator')
    const value = partIn(meter, 'meter-value')
    await expect(meter).toHaveAttribute('aria-valuenow', '0')
    await expect(value).toHaveTextContent('0%')
    await expect(indicator.style.width).toBe('0%')
    const add = canvas.getByRole('button', { name: 'Add 25' })
    await userEvent.click(add)
    await userEvent.click(add)
    await expect(meter).toHaveAttribute('aria-valuenow', '50')
    await expect(meter).toHaveAttribute('aria-valuetext', '50%')
    await expect(value).toHaveTextContent('50%')
    await expect(indicator.style.width).toBe('50%')
    const track = partIn(meter, 'meter-track').getBoundingClientRect()
    await waitFor(() =>
      expect(indicator.getBoundingClientRect().width).toBeCloseTo(
        track.width / 2,
        0,
      ),
    )
  },
}
