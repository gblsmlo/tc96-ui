import { ReferenceProperty } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { metaComponent } from '../../../../test-utils/meta-component'
import {
  referenceArgs,
  referenceArgTypes,
  ReferenceCanvas,
  type ReferenceControls,
  ComposedReference,
} from './reference-fixtures'

const meta = preview.type<{ args: ReferenceControls }>().meta({
  args: referenceArgs,
  argTypes: referenceArgTypes,
  component: metaComponent<ReferenceControls>(ReferenceProperty),
  decorators: [ReferenceCanvas],
  render: (args) => <ComposedReference {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Properties/ReferenceProperty/Variants',
})

/** A company, with the buildings icon. */
export const Account = meta.story({ args: { kind: 'account' } })

/** A product, with the package icon. */
export const Product = meta.story({ args: { kind: 'product' } })

/** The value with no fill, for a table cell or a list of details. */
export const Plain = meta.story({ args: { variant: 'plain' } })
