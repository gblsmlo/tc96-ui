import { Badge } from '@tc96/primitives/badge'
import preview from '../../../.storybook/preview'
import { badgeArgs } from './badge-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Badge/Variants',
  component: Badge,
  tags: ['!autodocs'],
  args: { ...badgeArgs },
  argTypes: { render: { control: false } },
})

/** For a label that sits beside a primary badge and should weigh less. */
export const Secondary = meta.story({ args: { variant: 'secondary' } })

/** For a quiet label on a busy surface. */
export const Outline = meta.story({ args: { variant: 'outline' } })

/** For a label that warns of something deleted or blocked. */
export const Destructive = meta.story({ args: { variant: 'destructive' } })

/** For a status that failed. */
export const ErrorVariant = meta.story({ args: { variant: 'error' } })

/** For a neutral status. */
export const Info = meta.story({ args: { variant: 'info' } })

/** For a status that finished well. */
export const Success = meta.story({ args: { variant: 'success' } })

/** For a status that needs attention soon. */
export const Warning = meta.story({ args: { variant: 'warning' } })

/** For a count: the badge becomes a circle. */
export const Round = meta.story({
  args: { children: '7', className: 'rounded-full' },
})
