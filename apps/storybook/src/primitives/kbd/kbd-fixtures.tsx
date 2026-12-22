import { ArrowElbowDownLeftIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Kbd, KbdGroup } from '@tc96/primitives/kbd'
import type { ComponentProps } from 'react'

type KbdProps = ComponentProps<typeof Kbd>

export const kbdArgs = { children: '⌘' }

export const EnterIcon = () => (
  <ArrowElbowDownLeftIcon aria-label="Enter" role="img" />
)

export const KeyCombinationRow = ({
  children: _children,
  ...props
}: KbdProps) => (
  <KbdGroup>
    <Kbd {...props}>Ctrl</Kbd>
    <Kbd {...props}>Shift</Kbd>
    <Kbd {...props}>P</Kbd>
  </KbdGroup>
)

export const KeyAndIconKey = (props: KbdProps) => (
  <KbdGroup>
    <Kbd {...props} />
    <Kbd {...props}>
      <EnterIcon />
    </Kbd>
  </KbdGroup>
)

export const SaveButton = ({ children: _children, ...props }: KbdProps) => (
  <Button aria-keyshortcuts="Meta+Enter Control+Enter" type="button">
    Save
    <Kbd
      {...props}
      aria-hidden="true"
      className="bg-primary-foreground/16 text-primary-foreground"
    >
      ⌘ ↵
    </Kbd>
  </Button>
)

export const ShortAndLongKey = ({
  children: _children,
  ...props
}: KbdProps) => (
  <div className="flex items-center gap-2">
    <Kbd {...props}>K</Kbd>
    <Kbd {...props}>Backspace</Kbd>
  </div>
)
