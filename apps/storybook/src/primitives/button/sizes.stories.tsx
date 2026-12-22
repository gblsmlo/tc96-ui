import { Button } from '@tc96/primitives/button'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { AddIcon, ButtonSizeRow, buttonArgs } from './button-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Button/Sizes',
  component: Button,
  tags: ['!autodocs'],
  args: { ...buttonArgs, onClick: fn() },
  argTypes: { render: { control: false } },
})

const iconOnly = { 'aria-label': 'Add', children: <AddIcon /> }

export const All = meta.story({
  tags: ['!test', '!manifest'],
  render: (args) => <ButtonSizeRow {...args} />,
})

export const Small = meta.story({ args: { size: 'sm' } })

export const Large = meta.story({ args: { size: 'lg' } })

export const ExtraLarge = meta.story({ args: { size: 'xl' } })

export const IconSmall = meta.story({ args: { ...iconOnly, size: 'icon-sm' } })

export const Icon = meta.story({ args: { ...iconOnly, size: 'icon' } })

export const IconLarge = meta.story({ args: { ...iconOnly, size: 'icon-lg' } })

export const IconExtraLarge = meta.story({
  args: { ...iconOnly, size: 'icon-xl' },
})
