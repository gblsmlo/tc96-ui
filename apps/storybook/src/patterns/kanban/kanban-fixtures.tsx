import type { Decorator } from '@storybook/react-vite'
import type { KanbanViewProps } from '@tc96/patterns'

export const kanbanControls = {
  include: ['loading', 'loadingCount'] satisfies (keyof KanbanViewProps)[],
}

export const KanbanCanvas: Decorator = (Story) => (
  <div className="h-[44rem] w-full max-w-6xl min-w-0 p-4">
    <Story />
  </div>
)
