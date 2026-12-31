import type { Decorator } from '@storybook/react-vite'
import type { ListProps } from '@tc96/patterns'

export const listControls = {
  include: [
    'title',
    'description',
    'iconColor',
    'variant',
  ] satisfies (keyof ListProps)[],
}

export const reports = [
  { description: 'Updated 2 hours ago by Anna', title: 'Quarterly report' },
  { description: 'Updated yesterday by Bruno', title: 'Sales forecast' },
  { description: 'Updated last week by Carla', title: 'Team budget' },
]

export const ListCanvas: Decorator = (Story) => (
  <div className="w-96 max-w-full">
    <Story />
  </div>
)
