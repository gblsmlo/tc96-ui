import { Text } from '@tc96/primitives/text'
import preview from '../../../.storybook/preview'
import { HeadingHierarchy, paragraph, TextCanvas } from './text-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Text/Layouts',
  component: Text,
  tags: ['!autodocs'],
  decorators: [TextCanvas],
  args: { children: paragraph, render: <p /> },
})

/** When the text follows the writing direction. */
export const TextAtStart = meta.story({ args: { align: 'start' } })

/** For a short line in a centered block. */
export const CenteredText = meta.story({ args: { align: 'center' } })

/** When the text hugs the end of the writing direction. */
export const TextAtEnd = meta.story({ args: { align: 'end' } })

/** When the text stays on the left in any writing direction. */
export const TextAtLeft = meta.story({ args: { align: 'left' } })

/** When the text stays on the right in any writing direction. */
export const TextAtRight = meta.story({ args: { align: 'right' } })

/** For a block of text with two straight edges. */
export const JustifiedText = meta.story({ args: { align: 'justify' } })

/** When a long line has to stay on one line in a narrow column. */
export const TruncatedLine = meta.story({ args: { truncate: true } })

/** When a page needs levels of titles over its body text. */
export const HeadingLevels = meta.story({
  render: () => <HeadingHierarchy />,
})
