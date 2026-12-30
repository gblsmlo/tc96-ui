import type { Decorator } from '@storybook/react-vite'
import type { EmailPropertyProps } from '@tc96/patterns'

export const emailControls = {
  include: [
    'variant',
    'display',
    'editing',
    'addDisabled',
    'disabled',
    'readOnly',
    'errorMessage',
    'placeholder',
    'ariaLabel',
  ] satisfies (keyof EmailPropertyProps)[],
}

export const EmailCanvas: Decorator = (Story) => (
  <div className="flex min-h-72 max-w-md items-start p-4">
    <Story />
  </div>
)
