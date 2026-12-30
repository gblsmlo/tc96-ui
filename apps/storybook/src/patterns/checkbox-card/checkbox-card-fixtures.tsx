import type { Decorator } from '@storybook/react-vite'
import type { CheckboxCardProps } from '@tc96/patterns'

export const checkboxCardArgs = {
  description: 'Describe what checking the box does.',
  title: 'Label text',
} satisfies Pick<CheckboxCardProps, 'description' | 'title'>

export const checkboxCardControls = {
  include: [
    'title',
    'description',
    'disabled',
  ] satisfies (keyof CheckboxCardProps)[],
}

export const CheckboxCardCanvas: Decorator = (Story) => (
  <div className="w-96 max-w-full">
    <Story />
  </div>
)
