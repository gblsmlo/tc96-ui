import { PersonProperty } from '@tc96/patterns'
import { expect } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { PersonCanvas } from './person-fixtures'
import { ComposedPerson, personArgs } from './person-harness'

const meta = preview.meta({
  component: PersonProperty,
  decorators: [PersonCanvas],
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Properties/PersonProperty/Measures',
})

export const NarrowScreenHidesTheSupportingLabel = meta.story({
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  render: () => <ComposedPerson {...personArgs} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Gabriel Melo')).toBeVisible()
    await expect(canvas.getByText('Dono')).not.toBeVisible()
  },
})
