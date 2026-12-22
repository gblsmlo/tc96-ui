import {
  ArrowUUpLeftIcon,
  ArrowUUpRightIcon,
  type Icon as PhosphorIcon,
  TextBIcon,
  TextItalicIcon,
  TextUnderlineIcon,
} from '@phosphor-icons/react'
import { Button, buttonVariants } from '@tc96/primitives/button'
import { Input } from '@tc96/primitives/input'
import { Toggle } from '@tc96/primitives/toggle'
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from '@tc96/primitives/toolbar'
import type { ComponentProps, ReactNode } from 'react'

interface ToolbarItem {
  icon: PhosphorIcon
  label: string
}

const historyItems: ToolbarItem[] = [
  { icon: ArrowUUpLeftIcon, label: 'Undo' },
  { icon: ArrowUUpRightIcon, label: 'Redo' },
]

const formattingItems: ToolbarItem[] = [
  { icon: TextBIcon, label: 'Bold' },
  { icon: TextItalicIcon, label: 'Italic' },
  { icon: TextUnderlineIcon, label: 'Underline' },
]

export const toolbarArgs = { 'aria-label': 'Editor' }

export type ActionArgs = { onAction?: () => void }

type ComposedToolbarProps = Omit<ComponentProps<typeof Toolbar>, 'children'> &
  ActionArgs & {
    disabledGroup?: boolean
    disabledItem?: boolean
    groups?: boolean
    input?: boolean
    link?: boolean
    separators?: boolean
  }

interface ItemsProps {
  children: ReactNode
  disabled?: boolean
  grouped: boolean
  label: string
  vertical: boolean
}

const Items = ({
  children,
  disabled,
  grouped,
  label,
  vertical,
}: Readonly<ItemsProps>) =>
  grouped ? (
    <ToolbarGroup
      aria-label={label}
      className={vertical ? 'flex-col' : undefined}
      disabled={disabled || undefined}
    >
      {children}
    </ToolbarGroup>
  ) : (
    children
  )

export const ComposedToolbar = ({
  disabledGroup,
  disabledItem,
  groups = true,
  input,
  link,
  onAction,
  separators = true,
  ...props
}: Readonly<ComposedToolbarProps>) => {
  const vertical = props.orientation === 'vertical'
  return (
    <Toolbar {...props} className={vertical ? 'flex-col' : undefined}>
      {link ? (
        <>
          <ToolbarLink
            className={buttonVariants({ variant: 'ghost' })}
            href="#documents"
          >
            All files
          </ToolbarLink>
          {separators ? <ToolbarSeparator /> : null}
        </>
      ) : null}
      <Items grouped={groups} label="History" vertical={vertical}>
        {historyItems.map(({ icon: Icon, label }) => (
          <ToolbarButton
            aria-label={label}
            disabled={disabledItem && label === 'Redo'}
            key={label}
            render={<Button size="icon" variant="ghost" />}
          >
            <Icon aria-hidden="true" />
          </ToolbarButton>
        ))}
      </Items>
      {separators ? <ToolbarSeparator /> : null}
      <Items
        disabled={disabledGroup}
        grouped={groups}
        label="Formatting"
        vertical={vertical}
      >
        {formattingItems.map(({ icon: Icon, label }) => (
          <ToolbarButton aria-label={label} key={label} render={<Toggle />}>
            <Icon aria-hidden="true" />
          </ToolbarButton>
        ))}
      </Items>
      {input ? (
        <>
          {separators ? <ToolbarSeparator /> : null}
          <ToolbarInput
            aria-label="Search"
            placeholder="Search"
            render={<Input className="w-40" />}
          />
        </>
      ) : null}
      {separators ? <ToolbarSeparator /> : null}
      <ToolbarButton onClick={onAction} render={<Button />}>
        Save
      </ToolbarButton>
    </Toolbar>
  )
}

export const ToolbarBeforeNeighbour = (props: ComposedToolbarProps) => (
  <div className="flex flex-col items-start gap-4">
    <ComposedToolbar {...props} />
    <Button variant="outline">Publish</Button>
  </div>
)

export const ToolbarWithUnfocusableItem = (
  props: ComponentProps<typeof Toolbar>,
) => (
  <Toolbar {...props}>
    <ToolbarButton render={<Button variant="ghost" />}>Undo</ToolbarButton>
    <ToolbarButton
      disabled
      focusableWhenDisabled={false}
      render={<Button variant="ghost" />}
    >
      Redo
    </ToolbarButton>
    <ToolbarButton render={<Button variant="ghost" />}>History</ToolbarButton>
  </Toolbar>
)

export const ToolbarWithAWideItem = (props: ComponentProps<typeof Toolbar>) => (
  <Toolbar {...props}>
    <ToolbarButton render={<Button variant="outline" />}>Preview</ToolbarButton>
    <ToolbarButton className="w-40" render={<Button variant="outline" />}>
      Publish
    </ToolbarButton>
  </Toolbar>
)
