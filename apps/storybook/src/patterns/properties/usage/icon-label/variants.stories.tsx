import { IconLabelProperty } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { metaComponent } from '../../../../test-utils/meta-component'
import {
  iconLabelArgs,
  iconLabelArgTypes,
  IconLabelCanvas,
  type IconLabelControls,
  ComposedIconLabel,
} from './icon-label-fixtures'

const meta = preview.type<{ args: IconLabelControls }>().meta({
  args: iconLabelArgs,
  argTypes: iconLabelArgTypes,
  component: metaComponent<IconLabelControls>(IconLabelProperty),
  decorators: [IconLabelCanvas],
  render: (args) => <ComposedIconLabel {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Properties/IconLabelProperty/Variants',
})

/** The value with no fill, for a table cell or a list of details. */
export const Plain = meta.story({ args: { variant: 'plain' } })
