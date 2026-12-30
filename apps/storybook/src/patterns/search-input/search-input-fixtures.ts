import type { SearchInputProps } from '@tc96/patterns'

export const searchInputControls = {
  include: [
    'placeholder',
    'variant',
    'disabled',
    'aria-label',
  ] satisfies (keyof SearchInputProps)[],
}
