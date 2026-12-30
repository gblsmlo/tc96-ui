import type { Decorator } from '@storybook/react-vite'
import type { EditableProps } from '@tc96/patterns'

export const editableControls = {
  include: [
    'placeholder',
    'autosize',
    'disabled',
    'readOnly',
    'required',
    'invalid',
  ] satisfies (keyof EditableProps)[],
}

export const EditableCanvas: Decorator = (Story) => (
  <div className="w-sm max-w-full">
    <Story />
  </div>
)
