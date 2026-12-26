import { SearchInput } from '@tc96/patterns'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  args: { 'aria-label': 'Buscar', placeholder: 'Buscar…' },
  component: SearchInput,
  tags: ['autodocs'],
  title: 'Patterns/SearchInput',
})

export const Default = meta.story()
