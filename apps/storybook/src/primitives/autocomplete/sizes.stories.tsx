import type { Meta, StoryObj } from '@storybook/react-vite'
import { Autocomplete } from '@tc96/primitives/autocomplete'
import { fn } from 'storybook/test'
import {
  AutocompleteCanvas,
  autocompleteArgs,
  ComposedAutocomplete,
  type ComposedAutocompleteProps,
} from './autocomplete-fixtures.tsx'

const meta = {
  title: 'Primitives/Autocomplete/Sizes',
  component: Autocomplete,
  tags: ['!autodocs'],
  decorators: [AutocompleteCanvas],
  args: { ...autocompleteArgs, onOpenChange: fn(), onValueChange: fn() },
  render: (args) => <ComposedAutocomplete {...args} />,
} satisfies Meta<ComposedAutocompleteProps>

export default meta

type Story = StoryObj<typeof meta>

export const Small: Story = { args: { size: 'sm' } }

export const Large: Story = { args: { size: 'lg' } }
