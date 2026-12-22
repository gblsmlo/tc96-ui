import { Spinner } from '@tc96/primitives/spinner'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  title: 'Primitives/Spinner/Sizes',
  component: Spinner,
  tags: ['!autodocs'],
})

export const Size16 = meta.story({ args: { className: 'size-4' } })

export const Size32 = meta.story({ args: { className: 'size-8' } })
