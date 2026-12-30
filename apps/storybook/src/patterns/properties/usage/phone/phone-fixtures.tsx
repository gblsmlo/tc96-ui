import type { Decorator } from '@storybook/react-vite'
import type { PhonePropertyProps } from '@tc96/patterns'

export const phoneControls = {
  include: [
    'variant',
    'display',
    'addDisabled',
    'disabled',
    'readOnly',
    'ariaLabel',
    'placeholder',
    'errorMessage',
  ] satisfies (keyof PhonePropertyProps)[],
}

export const PhoneCanvas: Decorator = (Story) => (
  <div className="flex min-h-72 max-w-md items-start p-4">
    <Story />
  </div>
)
