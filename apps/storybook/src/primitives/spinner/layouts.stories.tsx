import { Spinner } from '@tc96/primitives/spinner'
import preview from '../../../.storybook/preview'
import {
  SpinnerBesideText,
  SpinnerInInputAddon,
  SpinnerInPlaceOfContent,
  spinnerArgTypes,
  spinnerControls,
} from './spinner-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Spinner/Layouts',
  component: Spinner,
  tags: ['!autodocs'],
  parameters: { controls: spinnerControls },
  argTypes: spinnerArgTypes,
})

/** When the text already says what is loading; the spinner stays silent. */
export const BesideText = meta.story({
  render: (args) => <SpinnerBesideText {...args} />,
})

/** When a field is busy with what the user typed, such as a search. */
export const InInputAddon = meta.story({
  render: (args) => <SpinnerInInputAddon {...args} />,
})

/** When a whole area is waiting for its content. */
export const InPlaceOfContent = meta.story({
  render: (args) => <SpinnerInPlaceOfContent {...args} />,
})
