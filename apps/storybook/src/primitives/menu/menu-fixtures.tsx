import {
  ArchiveIcon,
  BookOpenIcon,
  ClockCounterClockwiseIcon,
  CopyIcon,
  DotsThreeIcon,
  EnvelopeIcon,
  FileTextIcon,
  FlagIcon,
  GlobeIcon,
  LinkIcon,
  LockIcon,
  PencilSimpleIcon,
  ShareNetworkIcon,
  SidebarIcon,
  TrashSimpleIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
} from '@tc96/primitives/dialog'
import {
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuLinkItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
  MenuTrigger,
} from '@tc96/primitives/menu'
import {
  type ComponentProps,
  type ComponentType,
  type ReactNode,
  useState,
} from 'react'

export const menuTriggerName = 'Open menu'

export const MenuCanvas = (Story: ComponentType) => (
  <div className="flex min-h-96 items-start justify-center px-48 py-40">
    <Story />
  </div>
)

export type MenuActionArgs = {
  onAction?: (action: string) => void
  onCheckedChange?: (checked: boolean, details: unknown) => void
  onValueChange?: (value: unknown, details: unknown) => void
}

export type ComposedMenuProps = MenuActionArgs &
  Pick<
    ComponentProps<typeof Menu>,
    'defaultOpen' | 'disabled' | 'onOpenChange'
  > & {
    align?: ComponentProps<typeof MenuPopup>['align']
    body?: ReactNode
    checkboxItems?: boolean
    checkboxVariant?: ComponentProps<typeof MenuCheckboxItem>['variant']
    closeOnClick?: boolean
    destructiveItem?: boolean
    disabledCheckboxItem?: boolean
    disabledRadioItem?: boolean
    disabledSubmenu?: boolean
    disabledItem?: boolean
    iconTrigger?: boolean
    icons?: boolean
    inset?: boolean
    insetLabel?: boolean
    insetLinkItem?: boolean
    insetSubTrigger?: boolean
    label?: string
    linkItem?: boolean
    linkVariant?: ComponentProps<typeof MenuLinkItem>['variant']
    openOnHover?: boolean
    radioGroup?: boolean
    shortcuts?: boolean
    side?: ComponentProps<typeof MenuPopup>['side']
    submenu?: boolean
  }

export const ComposedMenu = ({
  align,
  body,
  checkboxItems,
  checkboxVariant,
  closeOnClick,
  iconTrigger,
  defaultOpen = false,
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
  openOnHover,
  radioGroup,
  shortcuts,
  side,
  submenu,
}: Readonly<ComposedMenuProps>) => {
  const actions = (
    <>
      <MenuItem
        aria-keyshortcuts={shortcuts ? 'Meta+E' : undefined}
        closeOnClick={closeOnClick}
        onClick={() => onAction?.('edit')}
      >
        {icons ? <PencilSimpleIcon aria-hidden="true" /> : null}
        Edit
        {shortcuts ? <MenuShortcut>⌘E</MenuShortcut> : null}
      </MenuItem>
      <MenuItem
        aria-keyshortcuts={shortcuts ? 'Meta+D' : undefined}
        closeOnClick={closeOnClick}
        onClick={() => onAction?.('duplicate')}
      >
        {icons ? <CopyIcon aria-hidden="true" /> : null}
        Duplicate
        {shortcuts ? <MenuShortcut>⌘D</MenuShortcut> : null}
      </MenuItem>
      <MenuItem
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
      </MenuItem>
      {submenu ? (
        <MenuSub>
          <MenuSubTrigger disabled={disabledSubmenu} inset={insetSubTrigger}>
            {icons && !insetSubTrigger ? (
              <ShareNetworkIcon aria-hidden="true" />
            ) : null}
            Share
          </MenuSubTrigger>
          <MenuSubPopup>
            <MenuItem onClick={() => onAction?.('copy-link')}>
              Copy link
            </MenuItem>
            <MenuItem onClick={() => onAction?.('email')}>Email</MenuItem>
          </MenuSubPopup>
        </MenuSub>
      ) : null}
    </>
  )

  return (
    <Menu
      defaultOpen={defaultOpen}
      disabled={disabled}
      modal={!defaultOpen}
      onOpenChange={onOpenChange}
    >
      {iconTrigger ? (
        <MenuTrigger
          aria-label={menuTriggerName}
          openOnHover={openOnHover}
          render={<Button size="icon" variant="ghost" />}
        >
          <DotsThreeIcon aria-hidden="true" />
        </MenuTrigger>
      ) : (
        <MenuTrigger
          openOnHover={openOnHover}
          render={<Button variant="outline" />}
        >
          {menuTriggerName}
        </MenuTrigger>
      )}
      <MenuPopup align={align} side={side}>
        {body ?? (
          <>
            {label ? (
              <MenuGroup>
                <MenuGroupLabel inset={insetLabel}>{label}</MenuGroupLabel>
                {actions}
              </MenuGroup>
            ) : (
              actions
            )}
            {checkboxItems ? (
              <>
                <MenuSeparator />
                <MenuGroup>
                  <MenuGroupLabel>Panels</MenuGroupLabel>
                  <MenuCheckboxItem
                    defaultChecked
                    onCheckedChange={onCheckedChange}
                    variant={checkboxVariant}
                  >
                    Toolbar
                  </MenuCheckboxItem>
                  <MenuCheckboxItem
                    disabled={disabledCheckboxItem}
                    onCheckedChange={onCheckedChange}
                    variant={checkboxVariant}
                  >
                    Sidebar
                  </MenuCheckboxItem>
                </MenuGroup>
              </>
            ) : null}
            {radioGroup ? (
              <>
                <MenuSeparator />
                <MenuGroup>
                  <MenuGroupLabel>Density</MenuGroupLabel>
                  <MenuRadioGroup
                    defaultValue="comfortable"
                    onValueChange={onValueChange}
                  >
                    <MenuRadioItem disabled={disabledRadioItem} value="compact">
                      Compact
                    </MenuRadioItem>
                    <MenuRadioItem value="comfortable">
                      Comfortable
                    </MenuRadioItem>
                  </MenuRadioGroup>
                </MenuGroup>
              </>
            ) : null}
            {linkItem ? (
              <>
                <MenuSeparator />
                <MenuLinkItem
                  inset={insetLinkItem}
                  href="#documentation"
                  variant={linkVariant}
                >
                  {icons && !insetLinkItem ? (
                    <BookOpenIcon aria-hidden="true" />
                  ) : null}
                  Documentation
                </MenuLinkItem>
              </>
            ) : null}
            <MenuSeparator />
            <MenuItem
              onClick={() => onAction?.('delete')}
              variant={destructiveItem ? 'destructive' : 'default'}
            >
              {icons ? <TrashSimpleIcon aria-hidden="true" /> : null}
              Delete
            </MenuItem>
          </>
        )}
      </MenuPopup>
    </Menu>
  )
}

export const DialogFromMenu = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Menu>
        <MenuTrigger render={<Button variant="outline" />}>Project</MenuTrigger>
        <MenuPopup>
          <MenuItem onClick={() => setOpen(true)}>Settings…</MenuItem>
        </MenuPopup>
      </Menu>
      <Dialog onOpenChange={setOpen} open={open}>
        <DialogPopup>
          <DialogHeader>
            <DialogTitle>Project settings</DialogTitle>
            <DialogDescription>
              Rename the project, change who can see it or archive it.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              Done
            </DialogClose>
          </DialogFooter>
        </DialogPopup>
      </Dialog>
    </>
  )
}

export const LabelledGroupsBody = () => (
  <>
    <MenuGroup>
      <MenuGroupLabel>Edit</MenuGroupLabel>
      <MenuItem>
        <PencilSimpleIcon aria-hidden="true" />
        Rename
      </MenuItem>
      <MenuItem>
        <CopyIcon aria-hidden="true" />
        Duplicate
      </MenuItem>
    </MenuGroup>
    <MenuSeparator />
    <MenuGroup>
      <MenuGroupLabel>Share</MenuGroupLabel>
      <MenuItem>
        <LinkIcon aria-hidden="true" />
        Copy link
      </MenuItem>
      <MenuItem>
        <EnvelopeIcon aria-hidden="true" />
        Email
      </MenuItem>
    </MenuGroup>
    <MenuSeparator />
    <MenuItem variant="destructive">
      <TrashSimpleIcon aria-hidden="true" />
      Delete
    </MenuItem>
  </>
)

export const HeaderOverGroupsBody = () => (
  <>
    <MenuGroup>
      <MenuGroupLabel>
        <span className="flex items-center gap-2">
          <FileTextIcon aria-hidden="true" className="size-8 shrink-0" />
          <span className="grid">
            <span className="text-foreground text-sm">Document</span>
            <span className="font-normal">Edited 2 hours ago</span>
          </span>
        </span>
      </MenuGroupLabel>
      <MenuItem>
        <PencilSimpleIcon aria-hidden="true" />
        Edit
      </MenuItem>
      <MenuItem>
        <CopyIcon aria-hidden="true" />
        Duplicate
      </MenuItem>
    </MenuGroup>
    <MenuSeparator />
    <MenuItem>
      <ArchiveIcon aria-hidden="true" />
      Archive
    </MenuItem>
    <MenuSeparator />
    <MenuItem variant="destructive">
      <TrashSimpleIcon aria-hidden="true" />
      Delete
    </MenuItem>
  </>
)

const versions = [
  { author: 'Edited 2 hours ago', name: 'Version 3' },
  { author: 'Edited yesterday', name: 'Version 2' },
  { author: 'Edited last week', name: 'Version 1' },
]

export const TwoLineItemsBody = () => (
  <>
    <MenuGroup>
      <MenuGroupLabel>Versions</MenuGroupLabel>
      {versions.map((version) => (
        <MenuItem key={version.name}>
          <ClockCounterClockwiseIcon aria-hidden="true" />
          <span className="grid">
            <span>{version.name}</span>
            <span className="text-muted-foreground text-xs">
              {version.author}
            </span>
          </span>
        </MenuItem>
      ))}
    </MenuGroup>
    <MenuSeparator />
    <MenuItem className="justify-center">All versions</MenuItem>
  </>
)

const visibilities = [
  {
    description: 'Only you',
    icon: LockIcon,
    label: 'Private',
    value: 'private',
  },
  {
    description: 'Everyone in the team',
    icon: UsersIcon,
    label: 'Team',
    value: 'team',
  },
  {
    description: 'Anyone with the link',
    icon: GlobeIcon,
    label: 'Public',
    value: 'public',
  },
]

export const TwoLineRadioItemsBody = ({
  onValueChange,
}: Readonly<{
  onValueChange?: (value: unknown, details: unknown) => void
}>) => (
  <MenuGroup>
    <MenuGroupLabel>Visibility</MenuGroupLabel>
    <MenuRadioGroup defaultValue="team" onValueChange={onValueChange}>
      {visibilities.map(({ description, icon: Icon, label, value }) => (
        <MenuRadioItem key={value} value={value}>
          <Icon aria-hidden="true" />
          <span className="grid">
            <span>{label}</span>
            <span className="text-muted-foreground text-xs">{description}</span>
          </span>
        </MenuRadioItem>
      ))}
    </MenuRadioGroup>
  </MenuGroup>
)

const statuses = ['Draft', 'In review', 'Published']

export const RadioGroupInSubmenuBody = ({
  onValueChange,
}: Readonly<{
  onValueChange?: (value: unknown, details: unknown) => void
}>) => {
  const [status, setStatus] = useState('Draft')

  return (
    <>
      <MenuItem>
        <PencilSimpleIcon aria-hidden="true" />
        Edit
      </MenuItem>
      <MenuItem>
        <CopyIcon aria-hidden="true" />
        Duplicate
      </MenuItem>
      <MenuSub>
        <MenuSubTrigger>
          <FlagIcon aria-hidden="true" />
          Status
          <span className="ms-auto text-muted-foreground text-xs">
            {status}
          </span>
        </MenuSubTrigger>
        <MenuSubPopup>
          <MenuRadioGroup
            onValueChange={(value, details) => {
              setStatus(String(value))
              onValueChange?.(value, details)
            }}
            value={status}
          >
            {statuses.map((value) => (
              <MenuRadioItem key={value} value={value}>
                {value}
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </MenuSubPopup>
      </MenuSub>
      <MenuSeparator />
      <MenuItem variant="destructive">
        <TrashSimpleIcon aria-hidden="true" />
        Delete
      </MenuItem>
    </>
  )
}

export const EveryKindBody = () => (
  <>
    <MenuItem>
      <PencilSimpleIcon aria-hidden="true" />
      Edit
    </MenuItem>
    <MenuItem inset>Archive</MenuItem>
    <MenuLinkItem href="#documentation">
      <BookOpenIcon aria-hidden="true" />
      Documentation
    </MenuLinkItem>
    <MenuSub>
      <MenuSubTrigger>
        <ShareNetworkIcon aria-hidden="true" />
        Share
      </MenuSubTrigger>
      <MenuSubPopup>
        <MenuItem>Copy link</MenuItem>
      </MenuSubPopup>
    </MenuSub>
    <MenuSeparator />
    <MenuCheckboxItem defaultChecked>
      <SidebarIcon aria-hidden="true" />
      Sidebar
    </MenuCheckboxItem>
    <MenuCheckboxItem defaultChecked variant="switch">
      <ArchiveIcon aria-hidden="true" />
      Show archived
    </MenuCheckboxItem>
    <MenuRadioGroup defaultValue="delete">
      <MenuRadioItem value="delete">
        <TrashSimpleIcon aria-hidden="true" />
        Move to trash
      </MenuRadioItem>
    </MenuRadioGroup>
  </>
)
