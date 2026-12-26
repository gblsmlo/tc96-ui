import { SearchInput } from '@tc96/patterns'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  args: { 'aria-label': 'Buscar', placeholder: 'Buscar…' },
  component: SearchInput,
  tags: ['!autodocs'],
  title: 'Patterns/SearchInput/Variants',
})

/** For a search field over another surface, which shows through it. */
export const Outline = meta.story({ args: { variant: 'outline' } })
