import { StateSurface } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { stateSurfaceArgs } from './state-surface-fixtures.tsx'

const meta = preview.meta({
  args: stateSurfaceArgs,
  component: StateSurface,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  title: 'Patterns/StateSurface',
})

export const Default = meta.story()
