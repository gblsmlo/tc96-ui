import { Slider } from '@tc96/primitives/slider'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ComposedSlider, SliderCanvas, sliderArgs } from './slider-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Slider/States',
  component: Slider,
  tags: ['!autodocs'],
  decorators: [SliderCanvas],
  args: { ...sliderArgs, onValueChange: fn(), onValueCommitted: fn() },
  render: (args) => <ComposedSlider {...args} />,
})

/** The value cannot be changed yet; the user cannot focus or drag it. */
export const Disabled = meta.story({ args: { disabled: true } })
