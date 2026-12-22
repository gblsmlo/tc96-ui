import { Slider, SliderValue } from '@tc96/primitives/slider'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ComposedSlider, SliderCanvas, sliderArgs } from './slider-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Slider',
  component: Slider,
  subcomponents: { SliderValue },
  tags: ['autodocs'],
  decorators: [SliderCanvas],
  args: { ...sliderArgs, onValueChange: fn(), onValueCommitted: fn() },
  render: (args) => <ComposedSlider {...args} />,
})

export const Default = meta.story()
