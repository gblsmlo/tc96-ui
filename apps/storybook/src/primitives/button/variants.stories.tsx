import { Button } from '@tc96/primitives/button'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { buttonArgs, buttonVariantNames } from './button-fixtures.ts'

const meta = preview.meta({
  title: 'Primitives/Button/Variants',
  component: Button,
  tags: ['!autodocs'],
  args: { ...buttonArgs, onClick: fn() },
  argTypes: { render: { control: false } },
})

export const All = meta.story({
  tags: ['!test', '!manifest'],
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {buttonVariantNames.map((variant) => (
        <Button {...args} key={variant} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
})

/** For an action next to the primary one that should weigh less. */
export const Secondary = meta.story({ args: { variant: 'secondary' } })

/** For an action that should not compete with the primary one. */
export const Outline = meta.story({ args: { variant: 'outline' } })

/** For an action that deletes or cannot be undone. */
export const Destructive = meta.story({ args: { variant: 'destructive' } })

/** For a destructive action that should not dominate the screen. */
export const DestructiveOutline = meta.story({
  args: { variant: 'destructive-outline' },
})

/** For an action inside a toolbar or a dense row. */
export const Ghost = meta.story({ args: { variant: 'ghost' } })

/** For an action that reads as text inside a sentence. */
export const Link = meta.story({ args: { variant: 'link' } })
