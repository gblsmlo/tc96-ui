import { Spinner } from '@tc96/primitives/spinner'
import preview from '../../../.storybook/preview'
import { spinnerArgTypes, spinnerControls } from './spinner-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  parameters: { controls: spinnerControls },
  args: { color: 'currentColor', size: 'default', weight: 'regular' },
  argTypes: spinnerArgTypes,
})

export const Default = meta.story()
