import type { Decorator } from '@storybook/react-vite'
import type { RecordStatusListProps } from '@tc96/patterns'

export const statusListControls = {
  include: ['label'] satisfies (keyof RecordStatusListProps)[],
}

export const StatusListCanvas: Decorator = (Story) => (
  <div className="w-md max-w-full">
    <Story />
  </div>
)
