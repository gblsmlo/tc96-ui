import {
  ArchiveIcon,
  BookOpenIcon,
  CopyIcon,
  PencilSimpleIcon,
  ShareNetworkIcon,
  SidebarSimpleIcon,
  TrashSimpleIcon,
} from '@phosphor-icons/react'
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuItem,
  ContextMenuLinkItem,
  ContextMenuPopup,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubPopup,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from '@tc96/primitives/context-menu'
import {
  type ComponentProps,
  type ComponentType,
  useEffect,
  useRef,
} from 'react'

export const contextMenuTriggerText = 'Right-click here'

export const ContextMenuCanvas = (Story: ComponentType) => (
  <div className="flex min-h-96 items-center justify-center px-48 py-32">
    <Story />
  </div>
)

const triggerAreaClassName =
  'flex h-40 w-72 items-center justify-center rounded-lg border border-dashed text-muted-foreground text-sm'

export const rightClickAt = (area: HTMLElement, x?: number, y?: number) => {
  const { height, left, top, width } = area.getBoundingClientRect()
  const event = new MouseEvent('contextmenu', {
    bubbles: true,
    button: 2,
    cancelable: true,
    clientX: x ?? left + width / 2,
    clientY: y ?? top + height / 2,
  })
  area.dispatchEvent(event)
  return event
}

type OpenOnMountTriggerProps = ComponentProps<typeof ContextMenuTrigger> & {
  openOnMount?: boolean
}

export const OpenOnMountTrigger = ({
  openOnMount,
  ...props
}: Readonly<OpenOnMountTriggerProps>) => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (openOnMount && ref.current) rightClickAt(ref.current)
  }, [openOnMount])

  return <ContextMenuTrigger ref={ref} {...props} />
}

export type ContextMenuActionArgs = {
  onAction?: (action: string) => void
  onCheckedChange?: (checked: boolean, details: unknown) => void
  onValueChange?: (value: unknown, details: unknown) => void
}

export type ComposedContextMenuProps = ContextMenuActionArgs &
  Pick<ComponentProps<typeof ContextMenu>, 'disabled' | 'onOpenChange'> & {
    align?: ComponentProps<typeof ContextMenuPopup>['align']
    checkboxItems?: boolean
    checkboxIcons?: boolean
    checkboxVariant?: ComponentProps<typeof ContextMenuCheckboxItem>['variant']
    closeOnClick?: boolean
    destructiveItem?: boolean
    disabledCheckboxItem?: boolean
    disabledRadioItem?: boolean
    disabledSubmenu?: boolean
    disabledItem?: boolean
    icons?: boolean
    inset?: boolean
    insetLabel?: boolean
    insetLinkItem?: boolean
    insetSubTrigger?: boolean
    label?: string
    linkItem?: boolean
    linkVariant?: ComponentProps<typeof ContextMenuLinkItem>['variant']
    openOnMount?: boolean
    radioGroup?: boolean
    shortcuts?: boolean
    side?: ComponentProps<typeof ContextMenuPopup>['side']
    submenu?: boolean
  }

export const ComposedContextMenu = ({
  align,
  checkboxIcons,
  checkboxItems,
  checkboxVariant,
  closeOnClick,
  destructiveItem,
  disabledCheckboxItem,
  disabledRadioItem,
  disabledSubmenu,
  disabled,
  disabledItem,
  icons = true,
  inset,
  insetLabel,
  insetLinkItem,
  insetSubTrigger,
  label,
  linkItem,
  linkVariant,
  onAction,
  onCheckedChange,
  onOpenChange,
  onValueChange,
  openOnMount = false,
  radioGroup,
  shortcuts,
  side,
  submenu,
}: Readonly<ComposedContextMenuProps>) => {
  const actions = (
    <>
      <ContextMenuItem
        aria-keyshortcuts={shortcuts ? 'Meta+E' : undefined}
        closeOnClick={closeOnClick}
        onClick={() => onAction?.('edit')}
      >
        {icons ? <PencilSimpleIcon aria-hidden="true" /> : null}
        Edit
        {shortcuts ? <ContextMenuShortcut>⌘E</ContextMenuShortcut> : null}
      </ContextMenuItem>
      <ContextMenuItem
        aria-keyshortcuts={shortcuts ? 'Meta+D' : undefined}
        closeOnClick={closeOnClick}
        onClick={() => onAction?.('duplicate')}
      >
        {icons ? <CopyIcon aria-hidden="true" /> : null}
        Duplicate
        {shortcuts ? <ContextMenuShortcut>⌘D</ContextMenuShortcut> : null}
      </ContextMenuItem>
      <ContextMenuItem
        disabled={disabledItem}
        inset={inset || undefined}
        onClick={() => onAction?.('archive')}
      >
        {icons && !inset ? <ArchiveIcon aria-hidden="true" /> : null}
        Archive
        {disabledItem ? (
          <span className="ms-auto text-muted-foreground text-xs">
            Already archived
          </span>
        ) : null}
      </ContextMenuItem>
      {submenu ? (
        <ContextMenuSub>
          <ContextMenuSubTrigger
            disabled={disabledSubmenu}
            inset={insetSubTrigger}
          >
            {icons && !insetSubTrigger ? (
              <ShareNetworkIcon aria-hidden="true" />
            ) : null}
            Share
          </ContextMenuSubTrigger>
          <ContextMenuSubPopup>
            <ContextMenuItem onClick={() => onAction?.('copy-link')}>
              Copy link
            </ContextMenuItem>
            <ContextMenuItem onClick={() => onAction?.('email')}>
              Email
            </ContextMenuItem>
          </ContextMenuSubPopup>
        </ContextMenuSub>
      ) : null}
    </>
  )

  return (
    <ContextMenu disabled={disabled} onOpenChange={onOpenChange}>
      <OpenOnMountTrigger
        className={triggerAreaClassName}
        openOnMount={openOnMount}
      >
        {contextMenuTriggerText}
      </OpenOnMountTrigger>
      <ContextMenuPopup align={align} side={side}>
        {label ? (
          <ContextMenuGroup>
            <ContextMenuGroupLabel inset={insetLabel}>
              {label}
            </ContextMenuGroupLabel>
            {actions}
          </ContextMenuGroup>
        ) : (
          actions
        )}
        {checkboxItems ? (
          <>
            <ContextMenuSeparator />
            <ContextMenuGroup>
              <ContextMenuGroupLabel>Panels</ContextMenuGroupLabel>
              <ContextMenuCheckboxItem
                defaultChecked
                onCheckedChange={onCheckedChange}
                variant={checkboxVariant}
              >
                Toolbar
              </ContextMenuCheckboxItem>
              <ContextMenuCheckboxItem
                disabled={disabledCheckboxItem}
                onCheckedChange={onCheckedChange}
                variant={checkboxVariant}
              >
                {checkboxIcons ? (
                  <SidebarSimpleIcon aria-hidden="true" />
                ) : null}
                Sidebar
              </ContextMenuCheckboxItem>
            </ContextMenuGroup>
          </>
        ) : null}
        {radioGroup ? (
          <>
            <ContextMenuSeparator />
            <ContextMenuGroup>
              <ContextMenuGroupLabel>Density</ContextMenuGroupLabel>
              <ContextMenuRadioGroup
                defaultValue="comfortable"
                onValueChange={onValueChange}
              >
                <ContextMenuRadioItem
                  disabled={disabledRadioItem}
                  value="compact"
                >
                  Compact
                </ContextMenuRadioItem>
                <ContextMenuRadioItem value="comfortable">
                  Comfortable
                </ContextMenuRadioItem>
              </ContextMenuRadioGroup>
            </ContextMenuGroup>
          </>
        ) : null}
        {linkItem ? (
          <>
            <ContextMenuSeparator />
            <ContextMenuLinkItem
              inset={insetLinkItem}
              href="#documentation"
              variant={linkVariant}
            >
              {icons && !insetLinkItem ? (
                <BookOpenIcon aria-hidden="true" />
              ) : null}
              Documentation
            </ContextMenuLinkItem>
          </>
        ) : null}
        <ContextMenuSeparator />
        <ContextMenuItem
          onClick={() => onAction?.('delete')}
          variant={destructiveItem ? 'destructive' : 'default'}
        >
          {icons ? <TrashSimpleIcon aria-hidden="true" /> : null}
          Delete
        </ContextMenuItem>
      </ContextMenuPopup>
    </ContextMenu>
  )
}
