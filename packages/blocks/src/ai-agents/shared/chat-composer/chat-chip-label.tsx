import { FileTextIcon, GlobeIcon, LinkSimpleIcon } from '@phosphor-icons/react'
import { Text } from '@tc96/primitives/text'
import type { ReactElement } from 'react'
import type { ChatChip, ChatChipKind } from './types'

const chipIcons = {
  file: FileTextIcon,
  link: LinkSimpleIcon,
  page: GlobeIcon,
} satisfies Record<ChatChipKind, unknown>

/** Content of the `Badge` of a context chip: the icon and the text of one attached item. */
export function ChatChipLabel({
  chip,
}: Readonly<{
  /** The context chip to label. */
  chip: ChatChip
}>): ReactElement {
  const Icon = chipIcons[chip.kind ?? 'file']
  return (
    <>
      {chip.icon ?? <Icon aria-hidden="true" />}
      <Text foreground="inherit" size="sm" truncate>
        {chip.label}
      </Text>
    </>
  )
}
