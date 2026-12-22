import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { durations, easings } from '@tc96/tokens'
import { useState } from 'react'
import { expect } from 'storybook/test'

const meta = {
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Foundations/Motion',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

const durationRows = [
  { className: 'duration-fast', name: 'fast', use: 'Hover, press, focus' },
  {
    className: 'duration-normal',
    name: 'normal',
    use: 'Toggle, dropdown, accordion',
  },
  {
    className: 'duration-medium',
    name: 'medium',
    use: 'Dialog, sheet, drawer',
  },
  { className: 'duration-slow', name: 'slow', use: 'Progress, meter, gauge' },
] as const

const easingRows = [
  { className: 'ease-out', name: 'out', use: 'Enters' },
  { className: 'ease-in', name: 'in', use: 'Leaves' },
  { className: 'ease-in-out', name: 'in-out', use: 'Moves between states' },
  { className: 'ease-spring', name: 'spring', use: 'Playful feedback' },
] as const

function Track({
  className,
  label,
  moved,
  token,
  use,
}: Readonly<{
  className: string
  label: string
  moved: boolean
  token: string
  use: string
}>) {
  return (
    <li className="grid grid-cols-[8rem_1fr] items-center gap-4">
      <div className="flex flex-col">
        <code className="text-foreground text-sm">{label}</code>
        <span className="text-muted-foreground text-xs">{use}</span>
      </div>
      <div className="relative h-8 rounded-md bg-muted">
        <span
          className={`absolute inset-y-1 start-1 w-6 rounded-sm bg-primary transition-[translate] ${className} ${moved ? 'translate-x-[calc(min(30rem,60vw)-2rem)]' : ''}`}
          data-slot="motion-dot"
          data-token={token}
        />
      </div>
    </li>
  )
}

function MotionExample() {
  const [moved, setMoved] = useState(false)
  return (
    <div className="flex max-w-2xl flex-col gap-8">
      <Button onClick={() => setMoved((value) => !value)} variant="outline">
        {moved ? 'Move back' : 'Move'}
      </Button>
      <section aria-label="Durations" className="flex flex-col gap-3">
        <h3 className="font-semibold text-sm">Durations, on ease-in-out</h3>
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {durationRows.map(({ className, name, use }) => (
            <Track
              className={`${className} ease-in-out`}
              key={name}
              label={`${className} · ${durations[name]}`}
              moved={moved}
              token={`duration-${name}`}
              use={use}
            />
          ))}
        </ul>
      </section>
      <section aria-label="Easings" className="flex flex-col gap-3">
        <h3 className="font-semibold text-sm">Easings, on duration-slow</h3>
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {easingRows.map(({ className, name, use }) => (
            <Track
              className={`${className} duration-slow`}
              key={name}
              label={className}
              moved={moved}
              token={`ease-${name}`}
              use={use}
            />
          ))}
        </ul>
      </section>
    </div>
  )
}

const seconds = (value: string) => `${Number.parseFloat(value) / 1000}s`

const reducedMotionRule = () => {
  for (const sheet of document.styleSheets) {
    let rules: CSSRuleList
    try {
      rules = sheet.cssRules
    } catch {
      continue
    }
    for (const rule of rules)
      if (
        rule instanceof CSSMediaRule &&
        rule.conditionText.includes('prefers-reduced-motion: reduce')
      )
        for (const inner of rule.cssRules)
          if (
            inner instanceof CSSStyleRule &&
            inner.style.getPropertyValue('--transition-duration-normal')
          )
            return inner.style
  }
  return undefined
}

export const Example: Story = {
  render: () => <MotionExample />,
  play: async ({ canvasElement }) => {
    const dots = [
      ...canvasElement.querySelectorAll<HTMLElement>(
        '[data-slot="motion-dot"]',
      ),
    ]
    await expect(dots).toHaveLength(durationRows.length + easingRows.length)
    for (const { name } of durationRows) {
      const dot = dots.find(
        (element) => element.dataset.token === `duration-${name}`,
      )
      if (!dot) throw new Error(`Missing duration-${name}`)
      await expect(getComputedStyle(dot).transitionDuration).toBe(
        seconds(durations[name]),
      )
    }
    for (const { name } of easingRows) {
      const dot = dots.find(
        (element) => element.dataset.token === `ease-${name}`,
      )
      if (!dot) throw new Error(`Missing ease-${name}`)
      await expect(getComputedStyle(dot).transitionTimingFunction).toBe(
        easings[name],
      )
    }
    const reduced = reducedMotionRule()
    if (!reduced) throw new Error('Missing the reduced motion rule')
    for (const { name } of durationRows)
      await expect(
        reduced.getPropertyValue(`--transition-duration-${name}`).trim(),
      ).toBe('0ms')
  },
}
