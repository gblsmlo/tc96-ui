import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from '@tc96/primitives/progress'
import { useState } from 'react'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { ProgressCanvas } from './progress-frame.tsx'

interface ComposedProgressProps {
  label?: string
  max?: number
  showLabel?: boolean
  showValue?: boolean
  value?: number | null
}

const ComposedProgress = ({
  label = 'Label text',
  max,
  showLabel = true,
  showValue = true,
  value,
}: Readonly<ComposedProgressProps>) => {
  if (!showLabel && !showValue)
    return <Progress aria-label={label} max={max} value={value ?? null} />
  return (
    <Progress
      aria-label={showLabel ? undefined : label}
      max={max}
      value={value ?? null}
    >
      <div className="flex items-center gap-2">
        {showLabel ? <ProgressLabel>{label}</ProgressLabel> : null}
        {showValue ? <ProgressValue className="ms-auto" /> : null}
      </div>
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </Progress>
  )
}

const Advancing = () => {
  const [value, setValue] = useState(25)
  return (
    <div className="flex flex-col items-start gap-4">
      <Progress className="w-full" value={value}>
        <div className="flex items-center gap-2">
          <ProgressLabel>Profile setup</ProgressLabel>
          <ProgressValue className="ms-auto" />
        </div>
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
      <Button
        onClick={() => setValue(Math.min(value + 25, 100))}
        size="sm"
        variant="outline"
      >
        Next step
      </Button>
    </div>
  )
}

const meta = {
  args: { max: 100, value: 40 },
  component: Progress,
  decorators: [ProgressCanvas],
  parameters: { layout: 'centered' },
  render: (args) => <ComposedProgress {...args} />,
  subcomponents: {
    ProgressIndicator,
    ProgressLabel,
    ProgressTrack,
    ProgressValue,
  },
  title: 'Primitives/Progress',
} satisfies Meta<typeof Progress>

export default meta

type Story = StoryObj<typeof meta>

const partIn = (container: HTMLElement, slot: string) => {
  const part = container.querySelector(`[data-slot="${slot}"]`)
  if (!(part instanceof HTMLElement))
    throw new Error(`The part ${slot} did not render.`)
  return part
}

const statuses = ['data-progressing', 'data-complete', 'data-indeterminate']

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole('progressbar', {
      name: 'Label text',
    })
    const label = partIn(canvasElement, 'progress-label')
    await expect(bar).toHaveAttribute('aria-labelledby', label.id)
    await expect(bar).toHaveAttribute('aria-valuemin', '0')
    await expect(bar).toHaveAttribute('aria-valuemax', '100')
    await expect(bar).toHaveAttribute('aria-valuenow', '40')
    await expect(bar).toHaveAttribute('aria-valuetext', '40%')
    const value = partIn(canvasElement, 'progress-value')
    await expect(value).toHaveTextContent('40%')
    await expect(value).toHaveAttribute('aria-hidden', 'true')
  },
}

export const CustomRange: Story = {
  args: { max: 60, value: 30 },
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole('progressbar')
    await expect(bar).toHaveAttribute('aria-valuenow', '30')
    await expect(bar).toHaveAttribute('aria-valuemax', '60')
    await expect(partIn(canvasElement, 'progress-indicator').style.width).toBe(
      '50%',
    )
    await expect(partIn(canvasElement, 'progress-value')).toHaveTextContent(
      '50%',
    )
  },
}

export const Clamped: Story = {
  args: { value: 150 },
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole('progressbar')
    await expect(bar).toHaveAttribute('aria-valuenow', '100')
    await expect(bar).toHaveAttribute('aria-valuetext', '100%')
    await expect(bar).toHaveAttribute('data-complete')
    await expect(partIn(canvasElement, 'progress-indicator').style.width).toBe(
      '100%',
    )
  },
}

export const Indeterminate: Story = {
  args: { value: null },
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole('progressbar')
    await expect(bar).not.toHaveAttribute('aria-valuenow')
    await expect(bar).toHaveAttribute(
      'aria-valuetext',
      'indeterminate progress',
    )
    await expect(partIn(canvasElement, 'progress-value')).toHaveTextContent('')
    const indicator = partIn(canvasElement, 'progress-indicator')
    await expect(indicator.style.width).toBe('')
    await expect(indicator.getBoundingClientRect().height).toBe(0)
  },
}

export const Statuses: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      <ComposedProgress {...args} label="Progressing" />
      <ComposedProgress {...args} label="Complete" value={args.max ?? 100} />
      <ComposedProgress {...args} label="Indeterminate" value={null} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const expected = [
      ['Progressing', 'data-progressing'],
      ['Complete', 'data-complete'],
      ['Indeterminate', 'data-indeterminate'],
    ] as const
    for (const [name, status] of expected) {
      const bar = canvas.getByRole('progressbar', { name })
      const parts = [bar, ...bar.querySelectorAll('[data-slot^="progress-"]')]
      await expect(parts).toHaveLength(5)
      for (const part of parts) {
        for (const attribute of statuses) {
          if (attribute === status)
            await expect(part).toHaveAttribute(attribute)
          else await expect(part).not.toHaveAttribute(attribute)
        }
      }
    }
  },
}

export const BarOnly: Story = {
  render: (args) => (
    <ComposedProgress {...args} showLabel={false} showValue={false} />
  ),
}

export const WithoutValue: Story = {
  render: (args) => <ComposedProgress {...args} showValue={false} />,
}

export const ValueBeside: Story = {
  render: (args) => (
    <Progress {...args}>
      <ProgressLabel>Label text</ProgressLabel>
      <div className="flex items-center gap-3">
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
        <ProgressValue />
      </div>
    </Progress>
  ),
}

export const BuiltInTrack: Story = {
  render: (args) => <Progress {...args} aria-label="Label text" />,
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole('progressbar', {
      name: 'Label text',
    })
    const track = partIn(bar, 'progress-track')
    const indicator = partIn(track, 'progress-indicator')
    await expect(indicator.style.width).toBe('40%')
    await expect(track.getBoundingClientRect().height).toBe(6)
  },
}

export const FormattedValue: Story = {
  args: {
    format: { style: 'unit', unit: 'megabyte' },
    locale: 'en-US',
    max: 512,
    value: 502,
  },
  render: (args) => (
    <Progress {...args}>
      <div className="flex items-center gap-2">
        <ProgressLabel>Label text</ProgressLabel>
        <ProgressValue className="ms-auto" />
      </div>
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </Progress>
  ),
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole('progressbar')
    await expect(bar).toHaveAttribute('aria-valuetext', '502 MB')
    await expect(partIn(canvasElement, 'progress-value')).toHaveTextContent(
      '502 MB',
    )
  },
}

export const CustomValueText: Story = {
  args: {
    getAriaValueText: (_formatted, value) => `${value} of 512 MB uploaded`,
    max: 512,
    value: 502,
  },
  render: (args) => (
    <Progress {...args}>
      <div className="flex items-center gap-2">
        <ProgressLabel>Uploading quarterly-report.pdf</ProgressLabel>
        <ProgressValue className="ms-auto">
          {(_formatted, value) => `${value} / 512 MB`}
        </ProgressValue>
      </div>
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </Progress>
  ),
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole('progressbar', {
      name: 'Uploading quarterly-report.pdf',
    })
    await expect(bar).toHaveAttribute(
      'aria-valuetext',
      '502 of 512 MB uploaded',
    )
    await expect(partIn(canvasElement, 'progress-value')).toHaveTextContent(
      '502 / 512 MB',
    )
  },
}

export const FollowsValue: Story = {
  render: () => <Advancing />,
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Next step' }))
    const bar = canvas.getByRole('progressbar', { name: 'Profile setup' })
    await expect(bar).toHaveAttribute('aria-valuenow', '50')
    const track = partIn(bar, 'progress-track').getBoundingClientRect()
    const indicator = partIn(bar, 'progress-indicator')
    await expect(indicator.style.width).toBe('50%')
    await waitFor(() =>
      expect(indicator.getBoundingClientRect().width).toBeCloseTo(
        track.width / 2,
        0,
      ),
    )
  },
}
