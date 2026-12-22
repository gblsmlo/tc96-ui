import { InputGroup } from '@tc96/primitives/input-group'
import preview from '../../../.storybook/preview'
import {
  InputGroupCanvas,
  SearchGroup,
  SearchGroupWithButton,
  TextareaGroup,
  WebsiteField,
} from './input-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/InputGroup/Layouts',
  component: InputGroup,
  tags: ['!autodocs'],
  decorators: [InputGroupCanvas],
  render: (args) => <SearchGroup {...args} />,
})

/** When a word says where the search looks better than an icon. */
export const TextBeforeInput = meta.story({
  render: (args) => <SearchGroup {...args} icon={false} textBefore="docs/" />,
})

/** When the icon alone does not say where the search looks. */
export const IconAndTextBeforeInput = meta.story({
  render: (args) => <SearchGroup {...args} textBefore="docs/" />,
})

/** For a unit or a count that follows the text. */
export const TextAfterInput = meta.story({
  render: (args) => (
    <SearchGroup {...args} icon={false} textAfter="12 results" />
  ),
})

/** When the text needs a prefix and a suffix. */
export const TextOnBothSides = meta.story({
  render: (args) => (
    <SearchGroup
      {...args}
      icon={false}
      textAfter="12 results"
      textBefore="docs/"
    />
  ),
})

/** When the icon should not push the typed text. */
export const IconAfterInput = meta.story({
  render: (args) => <SearchGroup {...args} addonAlign="inline-end" />,
})

/** When the addon needs a row of its own above the text. */
export const IconAboveInput = meta.story({
  render: (args) => <SearchGroup {...args} addonAlign="block-start" />,
})

/** When the addon needs a row of its own below the text. */
export const IconBelowInput = meta.story({
  render: (args) => <SearchGroup {...args} addonAlign="block-end" />,
})

/** When the text is sent by a button. */
export const ButtonAfterInput = meta.story({
  render: (args) => <SearchGroupWithButton {...args} />,
})

/** For a longer text with its hint and button below. */
export const TextareaWithFooter = meta.story({
  render: (args) => <TextareaGroup {...args} />,
})

/** When the group is a named field with a hint. */
export const LabelAboveAndDescriptionBelow = meta.story({
  render: (args) => <WebsiteField {...args} />,
})
