import type { Decorator } from '@storybook/react-vite'
import type { AttachmentsPropertyProps } from '@tc96/patterns'

export const attachmentsControls = {
  include: ['ariaLabel'] satisfies (keyof AttachmentsPropertyProps)[],
}

export const AttachmentsCanvas: Decorator = (Story) => (
  <div className="flex w-full max-w-xl items-start p-4">
    <Story />
  </div>
)
