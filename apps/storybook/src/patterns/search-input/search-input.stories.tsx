import { SearchInput } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { searchInputControls } from './search-input-fixtures'

const meta = preview.meta({
  args: { 'aria-label': 'Buscar', placeholder: 'Buscar…' },
  argTypes: { disabled: { control: 'boolean' } },
  component: SearchInput,
  parameters: { controls: searchInputControls },
  tags: ['autodocs'],
  title: 'Patterns/SearchInput',
})

export const Default = meta.story()
