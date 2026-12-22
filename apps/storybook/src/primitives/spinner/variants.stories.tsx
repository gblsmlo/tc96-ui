import { Spinner } from '@tc96/primitives/spinner'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  title: 'Primitives/Spinner/Variants',
  component: Spinner,
  tags: ['!autodocs'],
})

/** When the wait belongs to something destructive, in the colour of its text. */
export const DestructiveText = meta.story({
  args: { className: 'text-destructive-foreground' },
})
