import { Slider } from '@tc96/primitives/slider'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedSlider,
  IconSlider,
  ScaleSlider,
  SliderCanvas,
  SliderWithInput,
  SliderWithoutValue,
  TrackOnlySlider,
  rangeThumbLabel,
  rangeValue,
  sliderArgs,
} from './slider-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Slider/Layouts',
  component: Slider,
  tags: ['!autodocs'],
  decorators: [SliderCanvas],
  args: { ...sliderArgs, onValueChange: fn(), onValueCommitted: fn() },
  render: (args) => <ComposedSlider {...args} />,
})

/** When the user picks a lower and an upper value. */
export const TwoThumbs = meta.story({
  args: { defaultValue: rangeValue, getAriaLabel: rangeThumbLabel },
})

/** When there is more room in height than in width. */
export const VerticalTrack = meta.story({
  args: { orientation: 'vertical' },
})

/** When the thumb may hang over the ends of the track. */
export const ThumbsCenteredOnTheEnds = meta.story({
  args: { defaultValue: 0, thumbAlignment: 'center' },
})

/** When the text around the slider already says what it sets. */
export const TrackOnly = meta.story({
  render: (args) => <TrackOnlySlider {...args} />,
})

/** When the position matters more than the number. */
export const WithoutValue = meta.story({
  render: (args) => <SliderWithoutValue {...args} />,
})

/** When an icon says what each end means. */
export const IconsAtBothEnds = meta.story({
  render: (args) => <IconSlider {...args} />,
})

/** When the user needs reference points along the track. */
export const ScaleBelow = meta.story({
  render: (args) => <ScaleSlider {...args} />,
})

/** When the user may also type the exact number. */
export const NumberInputBeside = meta.story({
  render: (args) => <SliderWithInput {...args} />,
})
