import { TagIcon } from '@phosphor-icons/react'
import { IconLabelProperty } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { IconLabelCanvas, iconLabelControls } from './icon-label-fixtures'

const meta = preview.meta({
  args: {
    ariaLabel: 'Origem',
    icon: TagIcon,
    label: 'Manual',
  },
  argTypes: { label: { control: 'text' } },
  component: IconLabelProperty,
  decorators: [IconLabelCanvas],
  parameters: { controls: iconLabelControls },
  tags: ['!autodocs'],
  title: 'Patterns/Properties/IconLabelProperty/Variants',
})

/** The value with no fill, for a table cell or a list of details. */
export const Plain = meta.story({ args: { variant: 'plain' } })
