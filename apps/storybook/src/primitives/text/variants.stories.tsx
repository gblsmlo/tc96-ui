import { Text } from '@tc96/primitives/text'
import preview from '../../../.storybook/preview'
import { paragraph, TextCanvas, textArgs } from './text-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Text/Variants',
  component: Text,
  tags: ['!autodocs'],
  decorators: [TextCanvas],
  args: textArgs,
})

/** For supporting text that reads after the main one. */
export const Muted = meta.story({ args: { foreground: 'muted' } })

/** For a message about an error or a loss. */
export const Destructive = meta.story({ args: { foreground: 'destructive' } })

/** When the surface around the text sets its color. */
export const Inherit = meta.story({ args: { foreground: 'inherit' } })

/** For titles, in the heading font. */
export const Heading = meta.story({ args: { family: 'heading' } })

/** For codes, identifiers and figures that line up. */
export const Mono = meta.story({ args: { family: 'mono' } })

/** For very large display text. */
export const Thin = meta.story({ args: { weight: 'thin' } })

/** For large display text that stays light. */
export const ExtraLight = meta.story({ args: { weight: 'extralight' } })

/** For large text that should not press. */
export const Light = meta.story({ args: { weight: 'light' } })

/** For a label that stands out a little. */
export const Medium = meta.story({ args: { weight: 'medium' } })

/** For a subheading. */
export const Semibold = meta.story({ args: { weight: 'semibold' } })

/** For a heading or a key figure. */
export const Bold = meta.story({ args: { weight: 'bold' } })

/** For a heading that leads the page. */
export const ExtraBold = meta.story({ args: { weight: 'extrabold' } })

/** For the heaviest display text. */
export const Black = meta.story({ args: { weight: 'black' } })

/** To reset the letter spacing set around the text. */
export const TrackingNormal = meta.story({ args: { tracking: 'normal' } })

/** For headings. */
export const TrackingTight = meta.story({ args: { tracking: 'tight' } })

/** For large display text. */
export const TrackingTighter = meta.story({ args: { tracking: 'tighter' } })

/** For small labels. */
export const TrackingWide = meta.story({ args: { tracking: 'wide' } })

/** For uppercase labels. */
export const TrackingWider = meta.story({ args: { tracking: 'wider' } })

/** For short uppercase eyebrows. */
export const TrackingWidest = meta.story({ args: { tracking: 'widest' } })

/** For a single line of large display text. */
export const LeadingNone = meta.story({
  args: { children: paragraph, leading: 'none', render: <p /> },
})

/** For a heading that wraps. */
export const LeadingTight = meta.story({
  args: { children: paragraph, leading: 'tight', render: <p /> },
})

/** For a short text in a dense area. */
export const LeadingSnug = meta.story({
  args: { children: paragraph, leading: 'snug', render: <p /> },
})

/** For large text that runs over several lines. */
export const LeadingNormal = meta.story({
  args: {
    children: paragraph,
    leading: 'normal',
    render: <p />,
    size: '2xl',
  },
})

/** For a long paragraph. */
export const LeadingRelaxed = meta.story({
  args: { children: paragraph, leading: 'relaxed', render: <p /> },
})

/** For text that needs the most air between its lines. */
export const LeadingLoose = meta.story({
  args: { children: paragraph, leading: 'loose', render: <p /> },
})
