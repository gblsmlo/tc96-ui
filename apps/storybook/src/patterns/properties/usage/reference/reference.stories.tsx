import { ReferenceProperty } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { ReferenceCanvas, referenceControls } from './reference-fixtures'

const meta = preview.meta({
  args: {
    label: 'Lead autorizado',
  },
  component: ReferenceProperty,
  decorators: [ReferenceCanvas],
  parameters: { controls: referenceControls },
  tags: ['autodocs'],
  title: 'Patterns/Properties/ReferenceProperty',
})

export const Default = meta.story()
