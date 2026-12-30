import type { Decorator } from '@storybook/react-vite'
import { CollectionToolbar } from '@tc96/patterns'

export const inToolbar: Decorator = (Story) => (
  <CollectionToolbar aria-label="Contacts" left={<Story />} />
)
