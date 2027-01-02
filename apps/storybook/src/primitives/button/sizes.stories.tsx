import { PlusIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  buttonArgs,
  buttonIconSizes,
  buttonTextSizes,
} from './button-fixtures.ts'

const meta = preview.meta({
  title: 'Primitives/Button/Sizes',
  component: Button,
  tags: ['!autodocs'],
  args: { ...buttonArgs, onClick: fn() },
  argTypes: { render: { control: false } },
})

const iconOnly = { 'aria-label': 'Add', children: <PlusIcon /> }

export const All = meta.story({
  tags: ['!test', '!manifest'],
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {buttonTextSizes.map((size) => (
        <Button {...args} key={size} size={size}>
          {size}
        </Button>
      ))}
      {buttonIconSizes.map((size) => (
        <Button {...args} aria-label={size} key={size} size={size}>
          <PlusIcon />
        </Button>
      ))}
    </div>
  ),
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
