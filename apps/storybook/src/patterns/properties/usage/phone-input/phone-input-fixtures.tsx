import type { Decorator } from '@storybook/react-vite'
import type { PhoneInputProps } from '@tc96/patterns/properties/display/phone-input/phone-input'

export const phoneInputControls = {
  include: [
    'disabled',
    'invalid',
    'readOnly',
    'ariaLabel',
    'placeholder',
  ] satisfies (keyof PhoneInputProps)[],
}

export const PhoneInputCanvas: Decorator = (Story) => (
  <div className="flex min-h-96 w-full max-w-sm items-start p-4">
    <Story />
  </div>
)
