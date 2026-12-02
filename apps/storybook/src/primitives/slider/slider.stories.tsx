import { SunDimIcon, SunIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/ui/button'
import { Form } from '@tc96/ui/form'
import { Slider, SliderValue } from '@tc96/ui/slider'
import { useState } from 'react'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { SliderCanvas } from './slider-frame.tsx'
import {
  ComposedSlider,
  IconSlider,
  ScaleSlider,
  SliderWithInput,
  sliderControlArgs,
} from './slider-layouts.tsx'
import { scaleMarks, singleDefaultValue } from './slider-variants.ts'

const onValueChange = fn()
const onValueCommitted = fn()
const onSubmit = fn()

const ringShadow = /0px 0px 0px 3px/

const meta = {
  args: { disabled: false, orientation: 'horizontal', thumbAlignment: 'edge' },
  beforeEach: () => {
    onValueChange.mockClear()
    onValueCommitted.mockClear()
    onSubmit.mockClear()
  },
  component: Slider,
  decorators: [SliderCanvas],
  parameters: { layout: 'centered' },
  render: (args) => (
    <ComposedSlider
      {...sliderControlArgs}
      disabled={args.disabled ?? false}
      orientation={args.orientation ?? 'horizontal'}
      thumbAlignment={args.thumbAlignment ?? 'edge'}
    />
  ),
  subcomponents: { SliderValue },
  title: 'Primitives/Slider',
} satisfies Meta<typeof Slider>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ComposedSlider
      {...sliderControlArgs}
      onValueChange={onValueChange}
      onValueCommitted={onValueCommitted}
    />
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('The field label names the group and the thumb', async () => {
      await expect(canvas.getByRole('group', { name: 'Opacity' })).toBeVisible()
      await expect(
        canvas.getByRole('slider', { name: 'Opacity' }),
      ).toBeInTheDocument()
    })

    await step('A key press reports the value and the commit', async () => {
      const group = canvas.getByRole('group', { name: 'Opacity' })
      await expect(group).not.toHaveAttribute('data-dirty')
      await expect(group).not.toHaveAttribute('data-touched')
      await userEvent.tab()
      await userEvent.keyboard('{ArrowRight}')
      await expect(onValueChange).toHaveBeenCalledOnce()
      await expect(onValueChange).toHaveBeenCalledWith(
        51,
        expect.objectContaining({ reason: 'keyboard' }),
      )
      await expect(onValueCommitted).toHaveBeenCalledOnce()
      await expect(onValueCommitted).toHaveBeenCalledWith(
        51,
        expect.objectContaining({ reason: 'keyboard' }),
      )
      await expect(group).toHaveAttribute('data-dirty')
      await expect(group).toHaveAttribute('data-touched')
    })
  },
}

export const Bounds: Story = {
  render: () => (
    <ComposedSlider
      {...sliderControlArgs}
      defaultValue={40}
      max={90}
      min={10}
    />
  ),
  play: async ({ canvasElement }) => {
    const thumb = within(canvasElement).getByRole('slider', { name: 'Opacity' })
    await expect(thumb).toHaveAttribute('aria-valuenow', '40')
    await expect(thumb).toHaveAttribute('min', '10')
    await expect(thumb).toHaveAttribute('max', '90')
  },
}

export const Step: Story = {
  render: () => <ComposedSlider {...sliderControlArgs} step={5} />,
  play: async ({ canvasElement }) => {
    const thumb = within(canvasElement).getByRole('slider', { name: 'Opacity' })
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
}

export const Range: Story = {
  render: () => <ComposedSlider {...sliderControlArgs} range />,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Each thumb is named by getAriaLabel', async () => {
      const thumbs = canvas.getAllByRole('slider')
      await expect(thumbs).toHaveLength(2)
      await expect(thumbs[0]).toHaveAccessibleName('Minimum')
      await expect(thumbs[1]).toHaveAccessibleName('Maximum')
    })

    await step('The value text says which end each thumb is', async () => {
      await expect(
        canvas.getByRole('slider', { name: 'Minimum' }),
      ).toHaveAttribute('aria-valuetext', '25 start range')
      await expect(
        canvas.getByRole('slider', { name: 'Maximum' }),
      ).toHaveAttribute('aria-valuetext', '75 end range')
    })

    await step('The output follows the thumbs', async () => {
      const output = canvas.getByRole('status')
      const minimum = canvas.getByRole('slider', { name: 'Minimum' })
      const maximum = canvas.getByRole('slider', { name: 'Maximum' })
      await expect(output).toHaveTextContent('25 – 75')
      await expect(output).toHaveAttribute('for', `${minimum.id} ${maximum.id}`)
      await userEvent.tab()
      await userEvent.keyboard('{ArrowRight}')
      await expect(output).toHaveTextContent('26 – 75')
    })
  },
}

export const RangeMinimumDistance: Story = {
  render: () => (
    <ComposedSlider
      {...sliderControlArgs}
      minStepsBetweenValues={10}
      onValueChange={onValueChange}
      range
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const minimum = canvas.getByRole('slider', { name: 'Minimum' })
    await userEvent.tab()
    await expect(minimum).toHaveFocus()
    await userEvent.keyboard('{End}')
    await expect(minimum).toHaveAttribute('aria-valuenow', '65')
    await expect(onValueChange).toHaveBeenLastCalledWith(
      [65, 75],
      expect.anything(),
    )
    await userEvent.keyboard('{ArrowRight}')
    await expect(minimum).toHaveAttribute('aria-valuenow', '65')
    await expect(
      canvas.getByRole('slider', { name: 'Maximum' }),
    ).toHaveAttribute('aria-valuenow', '75')
    await expect(onValueChange).toHaveBeenCalledOnce()
  },
}

export const FormattedValue: Story = {
  render: () => (
    <ComposedSlider
      {...sliderControlArgs}
      format={{ style: 'unit', unit: 'percent' }}
      locale="en-US"
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const thumb = canvas.getByRole('slider', { name: 'Opacity' })
    await expect(canvas.getByRole('status')).toHaveTextContent('50%')
    await expect(thumb).toHaveAttribute('aria-valuetext', '50%')
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('status')).toHaveTextContent('51%')
    await expect(thumb).toHaveAttribute('aria-valuetext', '51%')
  },
}

export const Vertical: Story = {
  args: { orientation: 'vertical' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('slider', { name: 'Opacity' })
    await expect(input).toHaveAttribute('aria-orientation', 'vertical')
    const control = canvasElement.querySelector('[data-slot="slider-control"]')
    const thumb = canvasElement.querySelector('[data-slot="slider-thumb"]')
    if (!control || !thumb) throw new Error('The slider renders no control')
    const { height, width } = control.getBoundingClientRect()
    await expect(height).toBeGreaterThan(width)
    await waitFor(() =>
      expect(getComputedStyle(thumb).visibility).toBe('visible'),
    )
    const startTop = thumb.getBoundingClientRect().top
    await userEvent.tab()
    await userEvent.keyboard('{End}')
    await expect(input).toHaveAttribute('aria-valuenow', '100')
    await waitFor(() =>
      expect(thumb.getBoundingClientRect().top).toBeLessThan(startTop - 40),
    )
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('group', { name: 'Opacity' }),
    ).toHaveAttribute('data-disabled')
    await expect(canvas.getByRole('slider', { name: 'Opacity' })).toBeDisabled()
    const control = canvasElement.querySelector('[data-slot="slider-control"]')
    if (!control) throw new Error('The slider renders no control')
    await expect(getComputedStyle(control).pointerEvents).toBe('none')
  },
}

export const SliderOnly: Story = {
  render: () => (
    <ComposedSlider {...sliderControlArgs} label="" showValue={false} />
  ),
}

export const WithoutValue: Story = {
  render: () => <ComposedSlider {...sliderControlArgs} showValue={false} />,
}

export const WithIcons: Story = {
  render: () => (
    <IconSlider
      defaultValue={singleDefaultValue}
      endIcon={SunIcon}
      label={sliderControlArgs.label}
      startIcon={SunDimIcon}
    />
  ),
}

export const WithScale: Story = {
  render: () => (
    <ScaleSlider
      defaultValue={singleDefaultValue}
      label={sliderControlArgs.label}
      marks={scaleMarks}
    />
  ),
}

export const WithInput: Story = {
  render: () => <SliderWithInput />,
}

const ControlledOpacity = () => {
  const [value, setValue] = useState(20)

  return (
    <div className="flex flex-col items-start gap-4">
      <Slider getAriaLabel={() => 'Opacity'} value={value} />
      <Button onClick={() => setValue(80)} variant="outline">
        Set to 80
      </Button>
    </div>
  )
}

export const Controlled: Story = {
  render: () => <ControlledOpacity />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('slider', { name: 'Opacity' })
    const thumb = canvasElement.querySelector('[data-slot="slider-thumb"]')
    if (!thumb) throw new Error('The slider renders no thumb')
    await expect(input).toHaveAttribute('aria-valuenow', '20')
    await waitFor(() =>
      expect(getComputedStyle(thumb).visibility).toBe('visible'),
    )
    const startLeft = thumb.getBoundingClientRect().left
    await userEvent.click(canvas.getByRole('button', { name: 'Set to 80' }))
    await expect(input).toHaveAttribute('aria-valuenow', '80')
    await waitFor(() =>
      expect(thumb.getBoundingClientRect().left).toBeGreaterThan(
        startLeft + 40,
      ),
    )
  },
}

export const KeyboardLargeSteps: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const thumb = within(canvasElement).getByRole('slider', { name: 'Opacity' })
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
    await userEvent.keyboard('{Home}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '0')
    await userEvent.keyboard('{End}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '100')
  },
}

export const RangeAtBounds: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedSlider {...sliderControlArgs} defaultValue={[0, 100]} range />
  ),
  play: async ({ canvasElement }) => {
    const control = canvasElement.querySelector('[data-slot="slider-control"]')
    const thumbs = canvasElement.querySelectorAll('[data-slot="slider-thumb"]')
    await expect(control).not.toBeNull()
    await expect(thumbs).toHaveLength(2)
    await waitFor(async () => {
      const bounds = control?.getBoundingClientRect()
      const first = thumbs[0]?.getBoundingClientRect()
      const last = thumbs[1]?.getBoundingClientRect()
      await expect(
        Math.abs((first?.left ?? 0) - (bounds?.left ?? 0)),
      ).toBeLessThanOrEqual(1)
      await expect(
        Math.abs((last?.right ?? 0) - (bounds?.right ?? 0)),
      ).toBeLessThanOrEqual(1)
    })
  },
}

export const FocusRing: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const thumb = canvasElement.querySelector('[data-slot="slider-thumb"]')
    if (!thumb) throw new Error('The slider renders no thumb')
    await expect(getComputedStyle(thumb).boxShadow).not.toMatch(ringShadow)
    await userEvent.tab()
    await expect(thumb.querySelector('input')).toHaveFocus()
    await waitFor(() =>
      expect(getComputedStyle(thumb).boxShadow).toMatch(ringShadow),
    )
  },
}

export const SubmitsThumbValues: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <Form
      className="flex flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit(
          new FormData(event.currentTarget).getAll('opacity').map(String),
        )
      }}
    >
      <ComposedSlider {...sliderControlArgs} name="opacity" range />
      <Button type="submit">Save</Button>
    </Form>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Save' }),
    )
    await expect(onSubmit).toHaveBeenCalledOnce()
    await expect(onSubmit).toHaveBeenCalledWith(['25', '75'])
  },
}
