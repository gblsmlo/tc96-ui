import { TextProperty } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { metaComponent } from '../../../../test-utils/meta-component'
import {
  textArgs,
  textArgTypes,
  TextCanvas,
  type TextControls,
  ComposedText,
} from './text-fixtures'

const meta = preview.type<{ args: TextControls }>().meta({
  args: textArgs,
  argTypes: textArgTypes,
  component: metaComponent<TextControls>(TextProperty),
  decorators: [TextCanvas],
  render: (args) => <ComposedText {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Properties/TextProperty/Variants',
})

/** The value with no fill, for a table cell or a list of details. */
export const Plain = meta.story({ args: { variant: 'plain' } })

/** A copy button that shows on hover and turns into a check after a copy. */
export const Copyable = meta.story({
  args: {
    ariaLabel: 'E-mail',
    copyable: true,
    icon: false,
    value: 'mariana@exemplo.com',
    variant: 'plain',
  },
})
