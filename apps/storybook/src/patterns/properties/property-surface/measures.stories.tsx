import { PropertySurface } from '@tc96/patterns'
import { expect } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { heightOf, startOf } from '../../../test-utils/edges'
import { PropertySurfaceCanvas } from './property-surface-fixtures'

const meta = preview.meta({
  component: PropertySurface,
  decorators: [PropertySurfaceCanvas],
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Properties/PropertySurface/Measures',
})

export const PlainTriggerKeepsTheLineOfTheText = meta.story({
  render: () => (
    <div className="grid gap-2">
      <div className="flex items-center" data-testid="trigger-row">
        <PropertySurface render={<button type="button" />} variant="plain">
          <span>Em progresso</span>
        </PropertySurface>
      </div>
      <div className="flex items-center" data-testid="text-row">
        <PropertySurface variant="plain">
          <span>Alta</span>
        </PropertySurface>
      </div>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(startOf(canvas.getByText('Em progresso'))).toBe(
      startOf(canvas.getByText('Alta')),
    )
    await expect(heightOf(canvas.getByTestId('trigger-row'))).toBe(
      heightOf(canvas.getByTestId('text-row')),
    )
  },
})
