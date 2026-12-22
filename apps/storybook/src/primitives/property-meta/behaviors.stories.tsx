import { PropertyMetaIcon } from '@tc96/primitives/property-meta'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  LabeledPropertyMetaIcon,
  propertyMeta,
} from './property-meta-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/PropertyMetaIcon/Behaviors',
  component: PropertyMetaIcon,
  tags: ['!autodocs'],
  args: { meta: propertyMeta },
  render: (args) => <LabeledPropertyMetaIcon {...args} />,
})

export const IconIsHiddenFromAssistiveTechnology = meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByText('Priority')).toBeVisible()
    const icon = canvasElement.querySelector('svg')
    await expect(icon).toBeVisible()
    await expect(icon).toHaveAttribute('aria-hidden', 'true')
  },
})
