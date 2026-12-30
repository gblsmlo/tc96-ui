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
  tags: ['!autodocs'],
  title: 'Patterns/Properties/ReferenceProperty/Variants',
})

/** A company, with the buildings icon. */
export const Account = meta.story({ args: { kind: 'account' } })

/** A product, with the package icon. */
export const Product = meta.story({ args: { kind: 'product' } })

/** The value with no fill, for a table cell or a list of details. */
export const Plain = meta.story({ args: { variant: 'plain' } })
