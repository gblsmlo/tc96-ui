import { Spinner } from '@tc96/primitives/spinner'
import preview from '../../../.storybook/preview'
import { spinnerArgTypes, spinnerControls } from './spinner-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Spinner/Sizes',
  component: Spinner,
  tags: ['!autodocs'],
  parameters: { controls: spinnerControls },
  argTypes: spinnerArgTypes,
})

export const Small = meta.story({ args: { size: 'sm' } })

export const Large = meta.story({ args: { size: 'lg' } })
