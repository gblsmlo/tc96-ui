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
  title: 'Patterns/Properties/TextProperty/States',
})

/** No value yet; the fallback stands in for it. */
export const Empty = meta.story({ args: { value: '' } })
