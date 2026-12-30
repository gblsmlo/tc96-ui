import type { Decorator } from '@storybook/react-vite'
import type { EditableTextProps } from '@tc96/patterns'

export const editableTextControls = {
  include: [
    'size',
    'multiline',
    'readOnly',
    'placeholder',
    'ariaLabel',
  ] satisfies (keyof EditableTextProps)[],
}

export const EditableTextCanvas: Decorator = (Story) => (
  <div className="w-80 max-w-full p-4">
    <Story />
  </div>
)
