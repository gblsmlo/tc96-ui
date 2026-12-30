import { StateSurface } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import preview from '../../../.storybook/preview'
import { stateSurfaceControls } from './state-surface-fixtures.tsx'

const meta = preview.meta({
  args: {
    actions: <Button variant="outline">Add contact</Button>,
    description: 'Add a contact to start your list.',
    kind: 'empty',
    title: 'No contacts yet',
  },
  component: StateSurface,
  parameters: { controls: stateSurfaceControls, layout: 'padded' },
  tags: ['autodocs'],
  title: 'Patterns/StateSurface',
})

export const Default = meta.story()
